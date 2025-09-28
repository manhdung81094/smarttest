using Contract.Repository.CauHoi;
using Model.Base;
using Model.Table;
using Service.Base;
using DocumentFormat.OpenXml.Packaging;
using Model.Request.Hub;
using Model.Respone;
using Service.Hub;
using Microsoft.Extensions.DependencyInjection;
using Model.Request.CauHoi;
using Model.Respone.CauHoi; 
using Wp = DocumentFormat.OpenXml.Wordprocessing;
using M = DocumentFormat.OpenXml.Math;
using System.Text;
using DocumentFormat.OpenXml; 
using System.Net;
using System.Globalization; 

namespace Service.CauHoi
{
    public class CauHoiService : CRUDService<SMT_Question>, ICauHoiService
    {
        ProcessHub _processHub;
        public CauHoiService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.CauHoi.CauHoi;
            this._processHub = _serviceProvider.GetRequiredService<ProcessHub>();
        }

        public async Task<PagingResult<List<SMT_Question_Answer>>> SelectPagingAsync(CauHoiSelectRequest request)
        {
            var question_paging = await _repositoryWrapper.CauHoi.CauHoi.SelectPagingAsync(request);
            if (question_paging.data != null && question_paging.data.Any())
            {
                var questions = question_paging.data;
                var answers = await _repositoryWrapper.CauHoi.CauTraLoi.SelectByQuestionIdsAsync(questions.Select(q => q.id).ToList());

                foreach (var answer in answers)
                {
                    if (!string.IsNullOrEmpty(answer.attach_file_link) && answer.attach_file_link.EndsWith(".mp3"))
                    {
                        var filePath = System.IO.Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", answer.attach_file_link.TrimStart('/'));

                        if (System.IO.File.Exists(filePath))
                        {
                            var bytes = await System.IO.File.ReadAllBytesAsync(filePath);
                            var base64 = Convert.ToBase64String(bytes);
                            var mime = "audio/mpeg"; // hoặc lấy từ answer.attach_file_type

                            answer.attach_file_data = $"data:{mime};base64,{base64}";
                        }
                    }
                }

                return new PagingResult<List<SMT_Question_Answer>>
                {
                    data = questions.Select(q => new SMT_Question_Answer
                    {
                        question = q,
                        answers = answers.Where(a => a.id_question == q.id).ToList()
                    }).ToList(),
                    page_count = question_paging.page_count,
                    page_number = question_paging.page_number,
                    page_size = question_paging.page_size,
                    total_count = question_paging.total_count
                };
            }
            return new PagingResult<List<SMT_Question_Answer>>
            {
                data = new List<SMT_Question_Answer>(),
                page_count = 0,
                page_number = 0,
                page_size = 0,
                total_count = 0,
            };
        }

        public async Task<FunctionResult<SMT_Question_Answer>> UpdateWithAnswersAsync(SMT_Question_Answer request)
        {
            var result = new SMT_Question_Answer();
            try
            {
                var user_id = GetCurrentUserId();
                var question = await _repositoryWrapper.CauHoi.CauHoi.SelectByIdAsync(request.question.id);
                if (question == null)
                    return new ErrorResult<SMT_Question_Answer>("Dữ liệu không hợp lệ");
                question.code = request.question.code;
                question.content = request.question.content;
                question.is_group_question = request.question.is_group_question;
                question.is_mix_answer = request.question.is_mix_answer;
                question.score = request.question.score;
                question.id_muc_tri_nang = request.question.id_muc_tri_nang;
                question.id_nhomcauhoi = request.question.id_nhomcauhoi;
                question.type_answer = request.question.type_answer;
                question.status = request.question.status;
                question.SetUpdateInfo(user_id);
                var isUpdateQuestion = await _repositoryWrapper.CauHoi.CauHoi.UpdateAsync(question);
                if (!isUpdateQuestion)
                {
                    return new ErrorResult<SMT_Question_Answer>("Lưu thất bại");
                }
                var answers = await _repositoryWrapper.CauHoi.CauTraLoi.SelectByQuestionIdsAsync(new List<int> { request.question.id });
                var answers_create = request.answers.Where(g => g.id == 0).ToList();
                var answers_update = (from a in request.answers join b in answers on a.id equals b.id select new { db = b, request = a }).Distinct().ToList();
                var answers_delete = answers.Where(g => !request.answers.Any(p => p.id == g.id)).Distinct().ToList();

                var task_creates = answers_create.Select(g =>
                {
                    g.SetInsertInfo(user_id);
                    return _repositoryWrapper.CauHoi.CauTraLoi.InsertAsync(g);
                }).ToList();
                var task_updates = answers_update.Select(g =>
                {
                    g.db.attach_file_link = g.request.attach_file_link;
                    g.db.attach_file_name = g.request.attach_file_name;
                    g.db.attach_file_type = g.request.attach_file_type;
                    g.db.content = g.request.content;
                    g.db.display_index = g.request.display_index;
                    g.db.score = g.request.score;
                    g.db.is_correct = g.request.is_correct;
                    g.db.is_fixed = g.request.is_fixed;
                    g.db.note = g.request.note;
                    g.db.note = g.request.note;
                    g.db.order_correct = g.request.order_correct;
                    g.db.SetUpdateInfo(user_id);
                    return _repositoryWrapper.CauHoi.CauTraLoi.UpdateAsync(g.db);
                }).ToList();
                var task_deletes = answers_delete.Select(g => _repositoryWrapper.CauHoi.CauTraLoi.DeleteAsync(g.id, user_id)).ToList();
                var allTasks = new List<Task>();
                allTasks.AddRange(task_creates);
                allTasks.AddRange(task_updates);
                allTasks.AddRange(task_deletes);
                await Task.WhenAll(
                    allTasks
                );
                answers = await _repositoryWrapper.CauHoi.CauTraLoi.SelectByQuestionIdsAsync(new List<int> { request.question.id });
                result = new SMT_Question_Answer
                {
                    question = question,
                    answers = answers.ToList(),
                };
            }
            catch (System.Exception ex)
            {
                return new ErrorResult<SMT_Question_Answer>("Lưu câu trả lời thất bại");
            }

            return new SuccessResult<SMT_Question_Answer>(result);
        }
        
        private async Task<ProcessChangedModel> CreateProcessStatusIniAsync(string progress_id, ProcessStatusRespone<ProcessStepDataBase> processStatusModel, string userId, int total)
        {
            processStatusModel.progress_id = progress_id;
            processStatusModel.steps = new List<ProcessStepRespone<ProcessStepDataBase>>();
            processStatusModel.steps.Add(new ProcessStepRespone<ProcessStepDataBase>()
            {
                id = 1,
                name = "Kiểm tra dữ liệu",
                data = new ProcessStepDataBase()
                {
                    total = total,
                    success = 0,
                    error = 0,
                    is_done = false,
                    is_processing = true
                }
            });
            processStatusModel.steps.Add(new ProcessStepRespone<ProcessStepDataBase>()
            {
                id = 2,
                name = "Import câu hỏi",
                data = new ProcessStepDataBase()
                {
                    total = total,
                    success = 0,
                    error = 0,
                    is_done = false,
                    is_processing = false
                }
            });
            var processChangedModel = new ProcessChangedModel()
            {
                user_id = userId,
                processStatus = processStatusModel
            };
            await _processHub.OnProcessChangedAsync(processChangedModel);
            return processChangedModel;
        }

        private string NumberToLetters(int number)
        {
            if (number < 1)
                throw new ArgumentOutOfRangeException(nameof(number), "Number must be greater than 0");

            string result = "";
            while (number > 0)
            {
                number--;  // 0-based
                result = (char)('A' + (number % 26)) + result;
                number /= 26;
            }
            return result;
        }
        public async Task<SMT_Title> SelectTitleAsync(CauHoiExportRequest request)
        {
            return await _repositoryWrapper.CauHoi.CauHoi.SelectTitleAsync(request);
        }

        public async Task<bool> QuestionCheckExistCode(string code)
        {
            return await _repositoryWrapper.CauHoi.CauHoi.QuestionCheckExistCode(code);
        }

        public async Task<List<SMT_Question>> SelectAllQuestionAsync(CauHoiSelectRequest request)
        {
            var all_question = await _repositoryWrapper.CauHoi.CauHoi.SelectAllQuestionAsync(request);
            return all_question;
        }

        public async Task<FunctionResult<bool>> ImportFromWordAsync(CauHoiImportRequest request, string progress_id)
        {
            var userId = this.GetCurrentUserId();
            await using var stream = request.data.OpenReadStream();
            using var memoryStream = new MemoryStream();
            await stream.CopyToAsync(memoryStream);
            memoryStream.Position = 0;

            using var wordDoc = WordprocessingDocument.Open(memoryStream, false);

            var tables = wordDoc.MainDocumentPart.Document.Body.Elements<Wp.Table>().ToList();
            if (!tables.Any())
                return new ErrorResult<bool>("Không tìm thấy bảng trong file");

            var rows = tables[0].Elements<Wp.TableRow>().ToList();
            if (rows == null || rows.Count < 2)
                return new ErrorResult<bool>("Không có nội dung cần import");

            var totalCount = rows.Count - 1;
            var hasProgress = !string.IsNullOrWhiteSpace(progress_id);

            ProcessStatusRespone<ProcessStepDataBase> processStatusModel = null;
            ProcessChangedModel processChangedModel = null;
            if (hasProgress)
            {
                processStatusModel = new ProcessStatusRespone<ProcessStepDataBase>();
                processChangedModel = await CreateProcessStatusIniAsync(progress_id, processStatusModel, userId, totalCount);
                if (processChangedModel != null)
                {
                    var processStatus = (ProcessStatusRespone<ProcessStepDataBase>)processChangedModel.processStatus;
                    processStatus.steps[0].data.is_done = true;
                    processStatus.steps[0].data.success = totalCount;
                    processStatus.steps[0].data.is_processing = false;
                    processStatus.steps[1].data.is_processing = true;
                    await _processHub.OnProcessChangedAsync(processChangedModel);
                }
            }

            int pageSize = Math.Max((int)(totalCount * 0.1), 20);
            int totalPages = (int)Math.Ceiling((double)totalCount / pageSize);
            var lockStatus = new SemaphoreSlim(1, 1);
            MainDocumentPart mainPart = wordDoc.MainDocumentPart;
            for (int pageIndex = 0; pageIndex < totalPages; pageIndex++)
            {
                var pageItems = rows.Skip(pageIndex * pageSize + 1).Take(pageSize).ToList();
                var tasks = pageItems.Select(async row =>
                {
                    bool check = true;
                    try
                    {
                        var cells = row.Elements<Wp.TableCell>().ToList();
                        if (cells.Count >= 5)
                        {
                            string code = cells[0].InnerText;
                            string contentQuestion = ExtractCellContent(cells[1], mainPart);
                            string answer_correct = cells[3].InnerText;
                            string answer_fix = cells[4].InnerText;
                            string score_str = cells[5].InnerText;
                            if (!string.IsNullOrEmpty(contentQuestion))
                            {
                                if (request.type_answer != 3)
                                {
                                    var question = new SMT_Question
                                    {
                                        code = code,
                                        content = contentQuestion,
                                        score = decimal.TryParse(score_str, out var score) ? score : 0,
                                        status = 1,
                                        type_answer = request.type_answer,
                                        is_group_question = false,
                                        is_mix_answer = true,
                                        id_mon = request.id_mon,
                                        id_chude = request.id_chude,
                                        id_nhomcauhoi = request.id_nhomcauhoi,
                                        id_muc_tri_nang = request.id_muc_tri_nang,
                                    };
                                    question.SetInsertInfo(this.GetCurrentUserId());
                                    var id_question = await _serviceWrapper.CauHoi.CauHoi.InsertAsync(question);
                                    if (id_question > 0)
                                    {
                                        var answerTask = new List<Task>();
                                        var table_ans = cells[2].Elements<Wp.Table>().ToList();
                                        if (table_ans.Any())
                                        {
                                            var rows_ans = table_ans[0].Elements<Wp.TableRow>().ToList();
                                            if (rows_ans.Any())
                                            {
                                                for (int i = 0; i < rows_ans.Count; i++)
                                                {
                                                    var cell_ans = rows_ans[i].Elements<Wp.TableCell>().ToList();
                                                    if (cell_ans.Any())
                                                    {
                                                        var content = ExtractCellContent(cell_ans[0], mainPart);
                                                        var answer = new SMT_Answer
                                                        {
                                                            id_question = id_question,
                                                            is_correct = !string.IsNullOrEmpty(answer_correct) && answer_correct[0] - 'A' == i,
                                                            content = content,
                                                            display_index = i + 1,
                                                            is_deleted = false,
                                                            is_fixed = !string.IsNullOrEmpty(answer_fix) && answer_fix[0] - 'A' == i,
                                                            note = "",
                                                            order_correct = 0,
                                                            score = 0,
                                                        };
                                                        answer.SetInsertInfo(this.GetCurrentUserId());
                                                        answerTask.Add(_repositoryWrapper.CauHoi.CauTraLoi.InsertAsync(answer));
                                                    }
                                                }
                                            }
                                        }
                                        if (answerTask.Any())
                                        {
                                            await Task.WhenAll(answerTask);
                                        }
                                    }
                                }
                                else // type_answer == 3
                                {
                                    var question = new SMT_Question
                                    {
                                        code = code,
                                        content = contentQuestion,
                                        score = decimal.TryParse(score_str, out var score) ? score : 0,
                                        status = 1,
                                        type_answer = request.type_answer,
                                        is_group_question = false,
                                        is_mix_answer = false,
                                        id_mon = request.id_mon,
                                        id_chude = request.id_chude,
                                        id_nhomcauhoi = request.id_nhomcauhoi,
                                        id_muc_tri_nang = request.id_muc_tri_nang,
                                    };
                                    question.SetInsertInfo(this.GetCurrentUserId());
                                    var id_question = await _serviceWrapper.CauHoi.CauHoi.InsertAsync(question);

                                    if (id_question > 0)
                                    {
                                        var answer = new SMT_Answer
                                        {
                                            id_question = id_question,
                                            is_correct = true,
                                            content = answer_correct,
                                            display_index = 1,
                                            is_deleted = false,
                                            is_fixed = true,
                                            note = "",
                                            order_correct = 0,
                                            score = 0,
                                        };
                                        answer.SetInsertInfo(this.GetCurrentUserId());
                                        await _repositoryWrapper.CauHoi.CauTraLoi.InsertAsync(answer);
                                    }
                                }
                            }
                        }
                        else
                        {
                            check = false;
                        }

                        if (processChangedModel != null)
                        {
                            await lockStatus.WaitAsync();
                            try
                            {
                                var processStatus = (ProcessStatusRespone<ProcessStepDataBase>)processChangedModel.processStatus;
                                processStatus.steps[1].data.success += check ? 1 : 0;
                                processStatus.steps[1].data.error += check ? 0 : 1;
                            }
                            finally
                            {
                                lockStatus.Release();
                            }
                            await _processHub.OnProcessChangedAsync(processChangedModel);
                        }
                    }
                    catch
                    {
                        check = false;
                    }
                });

                await Task.WhenAll(tasks);
            }

            if (processChangedModel != null)
            {
                var processStatus = (ProcessStatusRespone<ProcessStepDataBase>)processChangedModel.processStatus;
                processStatus.steps[1].data.is_done = true;
                processStatus.steps[1].data.is_processing = false;
                processChangedModel.is_finished = true;
                await _processHub.OnProcessChangedAsync(processChangedModel);
            }

            return new SuccessResult<bool>(true);
        }

        #region Process Import
        private string ExtractCellContent(Wp.TableCell cell, MainDocumentPart mainPart)
        {
            if (cell == null) return string.Empty;
            var sb = new StringBuilder();

            // 1) Paragraphs trong ô
            foreach (var para in cell.Elements<Wp.Paragraph>())
                sb.Append(ConvertParagraphToHtml(para, mainPart));

            // 2) Ảnh trực tiếp trong ô (DrawingML, VML, OLE)
            sb.Append(ExtractImages(cell, mainPart));

            // 3) Bảng con
            foreach (var tbl in cell.Elements<Wp.Table>())
                sb.Append(ConvertTableToHtml(tbl, mainPart));

            // 4) Textbox
            var txbxNodes = cell.Descendants().Where(e => e.LocalName == "txbxContent");
            foreach (var tx in txbxNodes)
            {
                foreach (var para in tx.Descendants<Wp.Paragraph>())
                    sb.Append(ConvertParagraphToHtml(para, mainPart));

                foreach (var tbl in tx.Descendants<Wp.Table>())
                    sb.Append(ConvertTableToHtml(tbl, mainPart));
            }

            // 5) Fallback lấy plain text
            if (sb.Length == 0 && !string.IsNullOrWhiteSpace(cell.InnerText))
                sb.Append("<p>" + WebUtility.HtmlEncode(cell.InnerText) + "</p>");

            return sb.ToString().Trim();
        }
        
        private string ExtractImages(OpenXmlElement element, MainDocumentPart mainPart)
        {
            var sb = new StringBuilder();

            // DrawingML (chuẩn .docx mới)
            foreach (var blip in element.Descendants<DocumentFormat.OpenXml.Drawing.Blip>())
            {
                string embedId = blip.Embed?.Value;
                if (!string.IsNullOrEmpty(embedId))
                    sb.Append(EmbedImageToBase64(mainPart, embedId));
            }

            // VML imagedata (file .doc cũ -> .docx)
            foreach (var imagedata in element.Descendants<DocumentFormat.OpenXml.Vml.ImageData>())
            {
                string rId = imagedata.RelationshipId;
                if (!string.IsNullOrEmpty(rId))
                    sb.Append(EmbedImageToBase64(mainPart, rId));
            }

            return sb.ToString();
        }

        private string EmbedImageToBase64(MainDocumentPart mainPart, string relId)
        {
            var imagePart = (ImagePart)mainPart.GetPartById(relId);
            using var stream = imagePart.GetStream();
            using var ms = new MemoryStream();
            stream.CopyTo(ms);
            string base64 = Convert.ToBase64String(ms.ToArray());
            string mimeType = imagePart.ContentType;
            return $"<img style=\"max-width: 100%\" src=\"data:{mimeType};base64,{base64}\" />";
        }

        /// <summary>
        /// Chuyển Wp.Table -> HTML table với inline border style cố gắng gần giống Word.
        /// </summary>
        
        private string ConvertTableToHtml(Wp.Table tbl, MainDocumentPart mainPart)
        {
            var sb = new StringBuilder();

            // Lấy danh sách row để biết index (cần cho logic insideH/insideV)
            var rows = tbl.Elements<Wp.TableRow>().ToList();
            int totalRows = rows.Count;
            int totalCols = rows.FirstOrDefault()?.Elements<Wp.TableCell>().Count() ?? 0;

            // Lấy table borders (tblPr -> tblBorders)
            var tblPr = tbl.GetFirstChild<Wp.TableProperties>();
            var tblBorders = tblPr?.GetFirstChild<Wp.TableBorders>();

            // Bắt đầu table (dùng border-collapse để các border cạnh sát nhau như Word)
            sb.Append("<table style='border-collapse:collapse; border-spacing:0; width:100%;'>");

            for (int r = 0; r < rows.Count; r++)
            {
                var tr = rows[r];
                sb.Append("<tr>");

                var cells = tr.Elements<Wp.TableCell>().ToList();
                for (int c = 0; c < cells.Count; c++)
                {
                    var tc = cells[c];

                    // lấy colspan (GridSpan) nếu có
                    var gridSpan = tc.GetFirstChild<Wp.TableCellProperties>()?.GetFirstChild<Wp.GridSpan>()?.Val?.Value;
                    string colspanAttr = "";
                    if (gridSpan.HasValue && gridSpan.Value > 1)
                        colspanAttr = $" colspan='{gridSpan.Value}'";

                    // build inline style: border per side (top/right/bottom/left) dựa trên tcBorders -> tblBorders -> insideH/insideV
                    string style = BuildCellBorderStyle(tc, tbl, tblBorders, r, c, totalRows, totalCols);

                    sb.Append($"<td{colspanAttr} style='{style}'>");

                    // nội dung cell (đệ quy)
                    sb.Append(ExtractCellContent(tc, mainPart));

                    sb.Append("</td>");
                }

                sb.Append("</tr>");
            }

            sb.Append("</table>");
            return sb.ToString();
        }

        /// <summary>
        /// Xây style CSS cho 1 ô: đọc tcBorders nếu có, nếu không lấy từ tblBorders + insideH/insideV.
        /// Trả về chuỗi inline CSS (ví dụ "border-top:1px solid #000; border-left: ...")
        /// </summary>
        
        private string BuildCellBorderStyle(Wp.TableCell tc, Wp.Table tbl, Wp.TableBorders tblBorders, int rowIndex, int colIndex, int totalRows, int totalCols)
        {
            var sides = new[] { "top", "right", "bottom", "left" };
            var sb = new StringBuilder();

            foreach (var side in sides)
            {
                var borderEl = FindBorderElementForSide(tc, tblBorders, side, rowIndex, colIndex, totalRows, totalCols);
                var css = BorderElementToCss(borderEl, side);
                if (!string.IsNullOrEmpty(css))
                    sb.Append(css);
            }

            // tối thiểu đảm bảo 1px solid nếu Word không cung cấp gì (để không mất khung hoàn toàn)
            // Nhưng nếu tất cả là 'none' thì sẽ không override
            if (!sb.ToString().Contains("border-"))
            {
                sb.Append("border:1px solid #000;");
            }

            // thêm padding nhỏ cho readability
            sb.Append("padding:2px;vertical-align:top;");

            return sb.ToString();
        }

        /// <summary>
        /// Tìm element border (OpenXmlElement) phù hợp cho 1 phía (top/right/bottom/left).
        /// Quy tắc: 1) ưu tiên tcBorders; 2) nếu không có, dùng table tblBorders (side); 
        /// 3) nếu side là interior (top khi không phải row 0 => insideH), left when not first column => insideV.
        /// </summary>
       
        private OpenXmlElement FindBorderElementForSide(Wp.TableCell tc, Wp.TableBorders tblBorders, string side, int rowIndex, int colIndex, int totalRows, int totalCols)
        {
            // 1) tcBorders
            var tcPr = tc.GetFirstChild<Wp.TableCellProperties>();
            var tcBorders = tcPr?.GetFirstChild<Wp.TableCellBorders>();
            if (tcBorders != null)
            {
                var el = tcBorders.Elements().FirstOrDefault(e => string.Equals(e.LocalName, side, StringComparison.OrdinalIgnoreCase));
                if (el != null) return el;
            }

            // 2) insideH / insideV (interior) nếu phù hợp
            if (tblBorders != null)
            {
                if (string.Equals(side, "top", StringComparison.OrdinalIgnoreCase) && rowIndex > 0)
                {
                    var insideH = tblBorders.GetFirstChild<Wp.InsideHorizontalBorder>();
                    if (insideH != null) return insideH;
                }
                if (string.Equals(side, "bottom", StringComparison.OrdinalIgnoreCase) && rowIndex < totalRows - 1)
                {
                    var insideH = tblBorders.GetFirstChild<Wp.InsideHorizontalBorder>();
                    if (insideH != null) return insideH;
                }
                if (string.Equals(side, "left", StringComparison.OrdinalIgnoreCase) && colIndex > 0)
                {
                    var insideV = tblBorders.GetFirstChild<Wp.InsideVerticalBorder>();
                    if (insideV != null) return insideV;
                }
                if (string.Equals(side, "right", StringComparison.OrdinalIgnoreCase) && colIndex < totalCols - 1)
                {
                    var insideV = tblBorders.GetFirstChild<Wp.InsideVerticalBorder>();
                    if (insideV != null) return insideV;
                }

                // 3) fallback lấy từ tblBorders side (top,left,right,bottom)
                var tbSide = tblBorders.Elements().FirstOrDefault(e => string.Equals(e.LocalName, side, StringComparison.OrdinalIgnoreCase));
                if (tbSide != null) return tbSide;
            }

            return null;
        }

        /// <summary>
        /// Chuyển OpenXml border element -> CSS cụ thể cho 1 side (ví dụ: "border-top:1px solid #000;")
        /// Sử dụng attribute 'val', 'sz', 'color' nếu có.
        /// </summary>
        /// 
       
        private string BorderElementToCss(OpenXmlElement borderEl, string side)
        {
            // side: top/right/bottom/left
            string cssSide = side switch
            {
                "top" => "top",
                "right" => "right",
                "bottom" => "bottom",
                "left" => "left",
                _ => "top"
            };

            if (borderEl == null)
                return ""; // không có border

            // lấy attribute val, sz, color
            var attrs = borderEl.GetAttributes();
            string? valAttr = attrs.FirstOrDefault(a => a.LocalName == "val").Value;
            string? szAttr = attrs.FirstOrDefault(a => a.LocalName == "sz").Value;
            string? colorAttr = attrs.FirstOrDefault(a => a.LocalName == "color").Value;

            // nếu val = nil/none => không border
            if (!string.IsNullOrEmpty(valAttr) &&
                (valAttr.Equals("nil", StringComparison.OrdinalIgnoreCase) ||
                 valAttr.Equals("none", StringComparison.OrdinalIgnoreCase)))
            {
                return $"border-{cssSide}: none;";
            }

            // map val -> css style
            string style = "solid";
            if (!string.IsNullOrEmpty(valAttr))
            {
                var v = valAttr.ToLowerInvariant();
                if (v.Contains("single")) style = "solid";
                else if (v.Contains("double")) style = "double";
                else if (v.Contains("dashed")) style = "dashed";
                else if (v.Contains("dotted")) style = "dotted";
                else if (v.Contains("thick")) style = "solid";
                else if (v.Contains("hair") || v.Contains("hairline")) style = "solid";
                else if (v.Contains("nil") || v.Contains("none")) return $"border-{cssSide}: none;";
                else style = "solid";
            }

            // kích thước (sz đơn vị: eighths of a point)
            double px = 1.0; // fallback
            if (!string.IsNullOrEmpty(szAttr) &&
                int.TryParse(szAttr, NumberStyles.Integer, CultureInfo.InvariantCulture, out var szInt) &&
                szInt > 0)
            {
                // convert to px: (sz / 8 pt) * (96/72)
                px = (szInt / 8.0) * (96.0 / 72.0);
                if (px < 0.5) px = 0.5; // không để mảnh quá
            }
            else
            {
                // fallback theo style
                if (style == "double") px = 2.0;
                else if (style == "dotted" || style == "dashed") px = 1.0;
                else px = 1.0;
            }

            // màu
            string color = "#000";
            if (!string.IsNullOrEmpty(colorAttr) &&
                !colorAttr.Equals("auto", StringComparison.OrdinalIgnoreCase))
            {
                // thường ở dạng "000000"
                color = colorAttr.StartsWith("#") ? colorAttr : "#" + colorAttr;
            }

            string pxStr = px.ToString("0.##", CultureInfo.InvariantCulture);
            return $"border-{cssSide}:{pxStr}px {style} {color};";
        }

        private string ConvertParagraphToHtml(Wp.Paragraph p, MainDocumentPart mainPart)
        {
            var sb = new StringBuilder();

            // 1. Lấy alignment nếu có trong ParagraphProperties
            string styleAlign = "";
            if (p.ParagraphProperties?.Justification?.Val != null)
            {
                string alignVal = p.ParagraphProperties.Justification.Val.InnerText?.ToLower() ?? "";
                switch (alignVal)
                {
                    case "center":
                        styleAlign = "text-align:center;";
                        break;
                    case "right":
                        styleAlign = "text-align:right;";
                        break;
                    case "both":
                        styleAlign = "text-align:justify;";
                        break;
                    default:
                        styleAlign = "text-align:left;";
                        break;
                }
            }

            sb.Append($"<p style='{styleAlign}'>");

            // 2. Duyệt qua child elements trong paragraph
            foreach (var child in p.ChildElements)
            {
                // (a) Normal text run
                if (child is Wp.Run run)
                {
                    //sb.Append(WebUtility.HtmlEncode(run.InnerText));
                    string text = WebUtility.HtmlEncode(run.InnerText);
                    var rPr = run.RunProperties;

                    if (rPr != null)
                    {
                        // Bold
                        if (rPr.Bold != null) text = $"<b>{text}</b>";
                        // Italic
                        if (rPr.Italic != null) text = $"<i>{text}</i>";
                        // Underline
                        if (rPr.Underline != null && rPr.Underline.Val != Wp.UnderlineValues.None)
                            text = $"<u>{text}</u>";
                        // Strike / DoubleStrike
                        if (rPr.Strike != null) text = $"<s>{text}</s>";
                        if (rPr.DoubleStrike != null) text = $"<span style=\"text-decoration:line-through double\">{text}</span>";
                        // Sup/Sub
                        if (rPr.VerticalTextAlignment != null)
                        {
                            if (rPr.VerticalTextAlignment.Val == Wp.VerticalPositionValues.Subscript)
                                text = $"<sub>{text}</sub>";
                            else if (rPr.VerticalTextAlignment.Val == Wp.VerticalPositionValues.Superscript)
                                text = $"<sup>{text}</sup>";
                        }
                        // SmallCaps / AllCaps
                        if (rPr.SmallCaps != null)
                            text = $"<span style=\"font-variant:small-caps\">{text}</span>";
                        if (rPr.Caps != null)
                            text = $"<span style=\"text-transform:uppercase\">{text}</span>";
                        // Hidden text
                        if (rPr.Vanish != null)
                            text = $"<span style=\"display:none\">{text}</span>";
                        // Font color
                        if (rPr.Color != null && !string.IsNullOrEmpty(rPr.Color.Val))
                            text = $"<span style=\"color:#{rPr.Color.Val}\">{text}</span>";
                        // Highlight
                        if (rPr.Highlight != null && rPr.Highlight.Val != null)
                            text = $"<span style=\"background-color:{rPr.Highlight.Val}\">{text}</span>";
                        // Shading
                        var shading = rPr.Shading;
                        if (shading != null && shading.Fill != null)
                            text = $"<span style=\"background-color:#{shading.Fill}\">{text}</span>";
                        // Font size
                        if (rPr.FontSize != null && !string.IsNullOrEmpty(rPr.FontSize.Val))
                        {
                            if (double.TryParse(rPr.FontSize.Val, out double halfPt))
                            {
                                double sizePt = halfPt / 2.0;
                                text = $"<span style=\"font-size:{sizePt}pt\">{text}</span>";
                            }
                        }
                        // Font family
                        if (rPr.RunFonts != null && !string.IsNullOrEmpty(rPr.RunFonts.Ascii))
                            text = $"<span style=\"font-family:{rPr.RunFonts.Ascii}\">{text}</span>";
                        // Spacing (letter-spacing)
                        if (rPr.Spacing != null)
                        {
                            double spacing = rPr.Spacing.Val.Value / 20.0; // twips to pt
                            text = $"<span style=\"letter-spacing:{spacing}pt\">{text}</span>";
                        }
                    }

                    sb.Append(text);
                }
                // (b) OfficeMath trực tiếp
                else if (child is M.OfficeMath math)
                {
                    sb.Append(OmmlToHtml(math));
                }
                // (c) Math Paragraph (m:oMathPara)
                else if (child is M.Paragraph mathPara)
                {
                    foreach (var om in mathPara.Elements<M.OfficeMath>())
                    {
                        sb.Append(OmmlToHtml(om));
                    }
                }
                // (d) fallback: oMathPara theo LocalName
                else if (child.LocalName == "oMathPara")
                {
                    foreach (var om in child.Elements().Where(e => e.LocalName == "oMath").OfType<M.OfficeMath>())
                    {
                        sb.Append(OmmlToHtml(om));
                    }
                }
                // (e) Drawing (ảnh)
                else if (child.LocalName == "drawing")
                {
                    sb.Append(ExtractImageFromDrawing(child, mainPart));
                }
                else if (child.LocalName == "pict")
                {
                    var imagedata = child.Descendants<DocumentFormat.OpenXml.Vml.ImageData>().FirstOrDefault();
                    if (imagedata != null)
                    {
                        string rId = imagedata.RelationshipId;
                        if (!string.IsNullOrEmpty(rId))
                        {
                            var imagePart = (ImagePart)mainPart.GetPartById(rId);
                            using var stream = imagePart.GetStream();
                            using var ms = new MemoryStream();
                            stream.CopyTo(ms);
                            string base64 = Convert.ToBase64String(ms.ToArray());
                            string mimeType = imagePart.ContentType;
                            sb.Append($"<img style=\"max-width: 100%\" src=\"data:{mimeType};base64,{base64}\" />");
                        }
                    }
                }
                // (f) OLE object (MathType)
                else if (child.LocalName == "object")
                {
                    var imagedata = child.Descendants<DocumentFormat.OpenXml.Vml.ImageData>().FirstOrDefault();
                    if (imagedata != null)
                    {
                        string rId = imagedata.RelationshipId;
                        if (!string.IsNullOrEmpty(rId))
                        {
                            var imagePart = (ImagePart)mainPart.GetPartById(rId);
                            using var stream = imagePart.GetStream();
                            using var ms = new MemoryStream();
                            stream.CopyTo(ms);
                            string base64 = Convert.ToBase64String(ms.ToArray());
                            string mimeType = imagePart.ContentType;
                            sb.Append($"<img style=\"max-width: 100%\" src=\"data:{mimeType};base64,{base64}\" />");
                        }
                    }
                }
            }

            sb.Append("</p>");
            return sb.ToString();
        }

        private string ExtractImageFromDrawing(OpenXmlElement drawingOrObject, MainDocumentPart mainPart)
        {
            // Tìm id của ảnh
            var blip = drawingOrObject.Descendants<DocumentFormat.OpenXml.Drawing.Blip>().FirstOrDefault();
            if (blip == null) return "";

            string embedId = blip.Embed.Value;
            var imagePart = (ImagePart)mainPart.GetPartById(embedId);

            using (var stream = imagePart.GetStream())
            using (var ms = new MemoryStream())
            {
                stream.CopyTo(ms);
                string base64 = Convert.ToBase64String(ms.ToArray());
                string mimeType = imagePart.ContentType; // ví dụ: "image/png"  
                return $"<img style=\"max-width: 100%\" src=\"data:{mimeType};base64,{base64}\" />";
            }
        }

        private static string OmmlToHtml(M.OfficeMath math)
        {
            var sb = new StringBuilder();
            sb.Append("<span class='math'>");

            foreach (var el in math.Elements())
            {
                sb.Append(ConvertOmmlToLatex(el));
            }

            sb.Append("</span>");
            return sb.ToString();
        }

        private static string ConvertOmmlToLatex(OpenXmlElement el)
        {
            if (el == null) return "";
            var sb = new StringBuilder();

            switch (el.LocalName)
            {
                case "oMath":
                case "oMathPara":
                    foreach (var c in el.Elements())
                        sb.Append(ConvertOmmlToLatex(c));
                    break;

                case "r":
                    sb.Append(el.InnerText);
                    break;

                case "f":
                    var num = el.Elements().FirstOrDefault(e => e.LocalName == "num");
                    var den = el.Elements().FirstOrDefault(e => e.LocalName == "den");
                    sb.Append(@"\frac{" + ConvertOmmlToLatex(num) + "}{" + ConvertOmmlToLatex(den) + "}");
                    break;

                case "rad":
                    var deg = el.Elements().FirstOrDefault(e => e.LocalName == "deg");
                    var radBase = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(deg != null
                        ? @"\sqrt[" + ConvertOmmlToLatex(deg) + "]{" + ConvertOmmlToLatex(radBase) + "}"
                        : @"\sqrt{" + ConvertOmmlToLatex(radBase) + "}");
                    break;

                case "sSub":
                    var eSub = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    var sub = el.Elements().FirstOrDefault(e => e.LocalName == "sub");
                    sb.Append("{" + ConvertOmmlToLatex(eSub) + "}_{" + ConvertOmmlToLatex(sub) + "}");
                    break;

                case "sSup":
                    var eSup = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    var sup = el.Elements().FirstOrDefault(e => e.LocalName == "sup");
                    sb.Append("{" + ConvertOmmlToLatex(eSup) + "}^{" + ConvertOmmlToLatex(sup) + "}");
                    break;

                case "sSubSup":
                    var eSS = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    var sub2 = el.Elements().FirstOrDefault(e => e.LocalName == "sub");
                    var sup2 = el.Elements().FirstOrDefault(e => e.LocalName == "sup");
                    sb.Append("{" + ConvertOmmlToLatex(eSS) + "}_{"
                              + ConvertOmmlToLatex(sub2) + "}^{" + ConvertOmmlToLatex(sup2) + "}");
                    break;

                case "limLow":
                    var limE = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    var limSub = el.Elements().FirstOrDefault(e => e.LocalName == "lim");
                    sb.Append(@"\lim_{" + ConvertOmmlToLatex(limSub) + "} " + ConvertOmmlToLatex(limE));
                    break;

                case "limUpp":
                    var uppE = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    var limSup = el.Elements().FirstOrDefault(e => e.LocalName == "lim");
                    sb.Append(@"\lim^{" + ConvertOmmlToLatex(limSup) + "} " + ConvertOmmlToLatex(uppE));
                    break;

                case "nary":
                    var chr = el.GetAttribute("chr", "").Value;
                    var subN = el.Elements().FirstOrDefault(e => e.LocalName == "sub");
                    var supN = el.Elements().FirstOrDefault(e => e.LocalName == "sup");
                    var baseN = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    var op = chr switch
                    {
                        "∑" => @"\sum",
                        "∏" => @"\prod",
                        "∫" => @"\int",
                        _ => @"\" + chr
                    };
                    sb.Append(op);
                    if (subN != null) sb.Append("_{" + ConvertOmmlToLatex(subN) + "}");
                    if (supN != null) sb.Append("^{" + ConvertOmmlToLatex(supN) + "}");
                    sb.Append(" " + ConvertOmmlToLatex(baseN));
                    break;

                case "func":
                    var fname = el.Elements().FirstOrDefault(e => e.LocalName == "name");
                    var arg = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(@"\" + ConvertOmmlToLatex(fname) + "(" + ConvertOmmlToLatex(arg) + ")");
                    break;

                case "m":
                    sb.Append(@"\begin{matrix}");
                    foreach (var row in el.Elements().Where(e => e.LocalName == "mr"))
                    {
                        var cells = row.Elements().Select(ConvertOmmlToLatex);
                        sb.Append(string.Join(" & ", cells) + @" \\ ");
                    }
                    sb.Append(@"\end{matrix}");
                    break;

                case "acc":
                    var eAcc = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(@"\bar{" + ConvertOmmlToLatex(eAcc) + "}");
                    break;

                case "bar":
                    var eBar = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(@"\overline{" + ConvertOmmlToLatex(eBar) + "}");
                    break;

                case "d":
                    var eDel = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(@"\left(" + ConvertOmmlToLatex(eDel) + @"\right)");
                    break;

                case "groupChr":
                    var pos = el.GetAttribute("pos", "").Value;
                    var eGrp = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(pos == "top"
                        ? @"\overbrace{" + ConvertOmmlToLatex(eGrp) + "}"
                        : @"\underbrace{" + ConvertOmmlToLatex(eGrp) + "}");
                    break;

                case "box":
                case "borderBox":
                    var boxed = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(@"\boxed{" + ConvertOmmlToLatex(boxed) + "}");
                    break;

                case "eqArr":
                    // ví dụ aligned equations
                    sb.Append(@"\begin{aligned}");
                    foreach (var r in el.Elements().Where(e => e.LocalName == "e"))
                        sb.Append(ConvertOmmlToLatex(r) + @" \\ ");
                    sb.Append(@"\end{aligned}");
                    break;

                case "phant":
                    var p = el.Elements().FirstOrDefault(e => e.LocalName == "e");
                    sb.Append(@"\phantom{" + ConvertOmmlToLatex(p) + "}");
                    break;

                default:
                    foreach (var c in el.Elements())
                        sb.Append(ConvertOmmlToLatex(c));
                    break;
            }

            return sb.ToString();
        }
        #endregion 
    }
}