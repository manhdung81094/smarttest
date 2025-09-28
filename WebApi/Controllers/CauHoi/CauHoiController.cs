using ClosedXML.Excel;
using Contract.Repository.CauHoi;
using Contract.Service;
using DocumentFormat.OpenXml.Office.SpreadSheetML.Y2023.MsForms;
using DocumentFormat.OpenXml.Packaging;
using DocumentFormat.OpenXml.Wordprocessing;
using Microsoft.AspNetCore.Mvc;
using Model.Request.CauHoi;
using Model.Respone.CauHoi;
using Model.Table;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.RegularExpressions;
using System.Threading.Tasks;


namespace WebApi.Controllers.CauHoi
{
    [ApiController]
    [Route("api/cau-hoi")]
    //[MustLogged]

    public class CauHoiController : BaseController
    {
        private ICauHoiService _cauHoiService;
        private ICauTraLoiService _cauTraLoiService;
        public CauHoiController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._cauHoiService = _serviceWrapper.CauHoi.CauHoi;
            this._cauTraLoiService = _serviceWrapper.CauHoi.CauTraLoi;
        }

        [HttpPost,Route("check-duplicate")]
        public async Task<ContentResult> CheckDuplicateAsync(CauHoiSelectRequest request)
        {
            var questions = await _cauHoiService.SelectAllQuestionAsync(request);
            // Nhóm câu hỏi trùng
            var grouped = questions
                .GroupBy(q => Normalize(q.content))
                .Where(g => g.Count() > 1)
                .Select(g => new
                {
                    content = g.Key,
                    count = g.Count(),
                    id = g.Select(x => x.id).ToList(),
                    code = g.Select(x => x.code).ToList()
                })
                .ToList();

            // Tính % trùng
            int totalQuestions = questions.Count;
            int totalDuplicates = grouped.Count();
            double duplicatePercentage = totalQuestions > 0 ? (double)totalDuplicates / totalQuestions * 100 : 0;

            // Trả về kết quả
            var result = new
            {
                TotalQuestions = totalQuestions, 
                DuplicateGroupsCount = grouped.Count,
                DuplicatePercentage = Math.Round(duplicatePercentage, 2),
                Duplicates = grouped
            };
            return this.OK(result);
            
        }

        [HttpPost, Route("select-paging")]
        public async Task<ContentResult> SelectPagingAsync(CauHoiSelectRequest request)
        {
            request.page_size = request.page_size == 0 ? 20 : request.page_size;
            var list = await _cauHoiService.SelectPagingAsync(request);
            return this.OK(list);
        }

        [HttpPost]
        [RequestSizeLimit(50_000_000)] // giới hạn kích thước request nếu có nhiều file
        public async Task<IActionResult> InsertAsync([FromForm] string json)
        {
            if (string.IsNullOrEmpty(json))
                return BadRequest("Dữ liệu không hợp lệ");

            var model = JsonSerializer.Deserialize<SMT_Question_Answer>(json, new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                NumberHandling = JsonNumberHandling.AllowReadingFromString
            });

            var question = model.question;
            bool isCheckExistCode = await _cauHoiService.QuestionCheckExistCode(question.code);
            if (isCheckExistCode)
            {
                return BadRequest("Mã câu hỏi đã tồn tại");
            }

            question.SetInsertInfo(this.GetUserId());
            question.id = await _cauHoiService.InsertAsync(question);
            if (question.id <= 0) return BadRequest("Thêm mới câu hỏi không thành công");

            // Parse và lưu file từ base64 nếu có
            foreach (var answer in model.answers ?? new List<SMT_Answer>())
            {
                if (!string.IsNullOrEmpty(answer.attach_file_link) && answer.attach_file_link.StartsWith("data:audio"))
                {
                    var base64Data = answer.attach_file_link.Substring(answer.attach_file_link.IndexOf(',') + 1);
                    var bytes = Convert.FromBase64String(base64Data);
                    var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "Uploads", "Audio");
                    Directory.CreateDirectory(uploadsFolder);

                    var fileName = $"{Guid.NewGuid()}.mp3";
                    var filePath = Path.Combine(uploadsFolder, fileName);
                    await System.IO.File.WriteAllBytesAsync(filePath, bytes);

                    answer.attach_file_link = $"/Uploads/Audio/{fileName}";
                    answer.attach_file_type = "audio/mpeg";
                    answer.attach_file_name = fileName;
                }
                answer.SetInsertInfo(this.GetUserId());
                answer.id_question = question.id;
                await _cauTraLoiService.InsertAsync(answer);
            }
            return OK(model);

            //var answers = model.answers;
            //if (answers != null && answers.Any())
            //{
            //    foreach (var answer in answers)
            //    {
            //        // Nếu có file tạm (base64 hoặc URL tạm)
            //        if (!string.IsNullOrEmpty(answer.attach_file_link) && answer.attach_file_link.StartsWith("data:audio"))
            //        {
            //            var base64Data = answer.attach_file_link.Substring(answer.attach_file_link.IndexOf(',') + 1);
            //            var bytes = Convert.FromBase64String(base64Data);

            //            var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(),"Uploads", "Audio");
            //            if (!Directory.Exists(uploadsFolder))
            //                Directory.CreateDirectory(uploadsFolder);

            //            var fileName = $"{Guid.NewGuid()}.mp3";
            //            var fullPath = Path.Combine(uploadsFolder, fileName);
            //            await System.IO.File.WriteAllBytesAsync(fullPath, bytes);

            //            answer.attach_file_link = $"/Uploads/Audio/{fileName}";
            //            answer.attach_file_type = "audio/mpeg";
            //            answer.attach_file_name = fileName;
            //        }

            //        answer.SetInsertInfo(this.GetUserId());
            //        answer.id_question = question.id;
            //        await _cauTraLoiService.InsertAsync(answer);
            //    }
            //}

            //return Ok(model);
        }

        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromForm] string json)
        {
            if (string.IsNullOrEmpty(json))
                return BadRequest("Dữ liệu không hợp lệ");

            var model = JsonSerializer.Deserialize<SMT_Question_Answer>(json, new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                NumberHandling = JsonNumberHandling.AllowReadingFromString
            });

            var isUpdated = await _cauHoiService.UpdateWithAnswersAsync(model);
            return isUpdated.is_success ? this.OK(isUpdated.data) : this.BadRequest();
        }
        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _cauHoiService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _cauHoiService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }

        [HttpPost("import-word/{progress_id}")]
        public async Task<IActionResult> ImportWord([FromForm] CauHoiImportRequest request, [FromRoute] string progress_id)
        {
            if (request.data == null || request.data.Length == 0)
                return this.Ok(false);

            var result = await _cauHoiService.ImportFromWordAsync(request, progress_id);
            return this.Ok(result.is_success);
        }

        [HttpPost("export-word")]
        public async Task<IActionResult> ExportWord([FromBody] List<SMT_Question_Answer> model)
        {
            var templatePath = Path.Combine(Directory.GetCurrentDirectory(), "Templates", "CauHoiTemplate.docx");
            if (!System.IO.File.Exists(templatePath))
                return BadRequest("Template file not found.");

            // Get metadata from the first question (adjust as needed)
            int id_mon = model.FirstOrDefault()?.question.id_mon ?? 0;
            int id_chude = model.FirstOrDefault()?.question.id_chude ?? 0;
            int id_nhomcauhoi = model.FirstOrDefault()?.question.id_nhomcauhoi ?? 0;
            int id_muc_tri_nang = model.FirstOrDefault()?.question.id_muc_tri_nang ?? 0;

            // Example: Use these values to get the title
            var titleRequest = new CauHoiExportRequest
            {
                id_mon = id_mon,
                id_chude = id_chude,
                id_nhomcauhoi = id_nhomcauhoi,
                id_muc_tri_nang = id_muc_tri_nang
            };
            SMT_Title title = await _cauHoiService.SelectTitleAsync(titleRequest);
            string titleText = $"Danh sách câu hỏi: {title.ten_nhomcauhoi} - Môn : {title.ky_hieu} - {title.ten_mon} - {title.ten_chude} - {title.ten_muc_tri_nang}";

            var t2 = model.Select(q =>
            {
                var n = q.question.content + ":\n" + string.Join("\n", q.answers.Select((a) => $"{(char)('A' + (a.display_index - 1))}. {a.content}"));
                string t = "";

                var result = q.answers.Where(a => a.is_correct).Select(o => o.display_index).ToList();

                switch (q.question.type_answer)
                {
                    case 1:
                        t = "Trắc nghiệm";
                        break;
                    default:
                        break;
                }
                ;

                return new QuestionDto
                {
                    code = q.question?.code ?? "",
                    note = n ?? "",
                    anwser = q.answers.Where(a => a.is_correct == true).Select(a => ((char)('A' + (a.display_index - 1))).ToString()).FirstOrDefault(),
                    type_anwser = t,
                    is_fixed = q.answers.Where(a => a.is_fixed == true).Select(a => a.is_fixed ? "D" : "").FirstOrDefault(),
                };
            }).ToList();

            byte[] resultBytes;
            using (var ms = new MemoryStream())
            {
                // Copy template to memory stream
                using (var fs = new FileStream(templatePath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite))
                {
                    fs.CopyTo(ms);
                }
                ms.Position = 0;

                using (var wordDoc = WordprocessingDocument.Open(ms, true))
                {
                    var mainPart = wordDoc.MainDocumentPart;
                    var body = mainPart.Document.Body;
                    var table = mainPart.Document.Body.Elements<Table>().FirstOrDefault();
                    if (table == null)
                        return BadRequest("No table found in template.");

                    // Create a new paragraph for the title
                    var titleParagraph = new Paragraph(
                        new Run(
                            new RunProperties(
                                new Bold(),
                                new FontSize() { Val = "30" },
                                new RunFonts() { Ascii = "Times New Roman" }
                            ),
                            new Text(titleText)
                        )
                    )
                    {
                        ParagraphProperties = new ParagraphProperties(
                            new Justification() { Val = JustificationValues.Center },
                            new SpacingBetweenLines() { After = "200" }
                        )
                    };
                    // Insert the title paragraph at the top of the body
                    var firstTable = body.Elements<Table>().FirstOrDefault();
                    if (firstTable != null)
                    {
                        body.InsertBefore(titleParagraph, firstTable);
                    }
                    else
                    {
                        body.PrependChild(titleParagraph);
                    }

                    // Remove the second row (placeholder)
                    var rows = table.Elements<TableRow>().ToList();
                    if (rows.Count < 2)
                        return BadRequest("Template table must have at least 2 rows (header + placeholder).");
                    rows[1].Remove();

                    // Insert data rows
                    for (int i = 0; i < t2.Count; i++)
                    {
                        var q = t2[i];
                        // Clone the header row for formatting
                        var newRow = (TableRow)rows[0].CloneNode(true);
                        var cells = newRow.Elements<TableCell>().ToList();
                        var noteLines = q.note.Split(new[] { "\r\n", "\n" }, StringSplitOptions.None);

                        SetCellText(cells[0], (i + 1).ToString());
                        SetCellText(cells[1], q.code ?? "");
                        SetCellTextWithLines(cells[2], noteLines);
                        SetCellText(cells[3], q.anwser ?? "");
                        SetCellText(cells[4], q.type_anwser ?? "");
                        SetCellText(cells[5], q.is_fixed ?? "");

                        table.AppendChild(newRow);
                    }

                    mainPart.Document.Save();
                }

                resultBytes = ms.ToArray();
            }

            var fileName = $"DanhSachCauHoi_{DateTime.Now:yyyyMMddHHmmss}.docx";
            //return File(resultBytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document", fileName);
            return this.OK(File(resultBytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document", fileName));
        }

        [HttpPost("export-excel")]
        public async Task<IActionResult> ExportExcelAsync([FromBody] List<SMT_Question_Answer> model)
        {
            if (model == null || !model.Any())
                return BadRequest("No data to export.");

            int id_mon = model.FirstOrDefault()?.question.id_mon ?? 0;
            int id_chude = model.FirstOrDefault()?.question.id_chude ?? 0;
            int id_nhomcauhoi = model.FirstOrDefault()?.question.id_nhomcauhoi ?? 0;
            int id_muc_tri_nang = model.FirstOrDefault()?.question.id_muc_tri_nang ?? 0;


            // Example: Use these values to get the title
            var titleRequest = new CauHoiExportRequest
            {
                id_mon = id_mon,
                id_chude = id_chude,
                id_nhomcauhoi = id_nhomcauhoi,
                id_muc_tri_nang = id_muc_tri_nang
            };
            SMT_Title title = await _cauHoiService.SelectTitleAsync(titleRequest);
            string titleText = $"Danh sách câu hỏi: {title.ten_nhomcauhoi} - Môn : {title.ky_hieu} - {title.ten_mon} - {title.ten_chude} - {title.ten_muc_tri_nang}";

            var t2 = model.Select(q =>
            {
                var n = q.question.content + ":\n" + string.Join("\n", q.answers.Select((a) => $"{(char)('A' + (a.display_index - 1))}. {a.content}"));
                string t = "";

                var result = q.answers.Where(a => a.is_correct).Select(o => o.display_index).ToList();

                switch (q.question.type_answer)
                {
                    case 1:
                        t = "Trắc nghiệm";
                        break;
                    default:
                        break;
                }
                ;

                return new QuestionDto
                {
                    code = q.question?.code ?? "",
                    note = n ?? "",
                    anwser = q.answers.Where(a => a.is_correct == true).Select(a => ((char)('A' + (a.display_index - 1))).ToString()).FirstOrDefault(),
                    type_anwser = t,
                    is_fixed = q.answers.Where(a => a.is_fixed == true).Select(a => a.is_fixed ? "D" : "").FirstOrDefault(),
                };
            }).ToList();

            using var workbook = new XLWorkbook();
            var worksheet = workbook.Worksheets.Add("Questions");

            // Add title with formatting
            worksheet.Cell("A1").Value = titleText;
            worksheet.Range("A1:G1").Merge();
            var titleStyle = worksheet.Cell("A1").Style;
            titleStyle.Font.Bold = true;
            titleStyle.Font.FontSize = 14;
            titleStyle.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;

            // Headers (now at row 2)
            int headerRow = 2;
            worksheet.Cell(headerRow, 1).Value = "STT";
            worksheet.Cell(headerRow, 2).Value = "Code";
            worksheet.Cell(headerRow, 3).Value = "Câu hỏi và đáp án";
            worksheet.Cell(headerRow, 4).Value = "Đáp án đúng";
            worksheet.Cell(headerRow, 5).Value = "Loại";
            worksheet.Cell(headerRow, 6).Value = "Cố định";

            // Style header row
            var headerRange = worksheet.Range(headerRow, 1, headerRow, 6);
            headerRange.Style.Font.Bold = true;
            headerRange.Style.Fill.BackgroundColor = XLColor.LightGray;
            headerRange.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;
            headerRange.Style.Alignment.WrapText = true;

            // Data rows
            int row = headerRow + 1;
            foreach (var (item, idx) in t2.Select((x, i) => (x, i + 1)))
            {
                worksheet.Cell(row, 1).Value = idx;
                worksheet.Cell(row, 2).Value = item.code;
                worksheet.Cell(row, 3).Value = item.note;
                worksheet.Cell(row, 4).Value = item.anwser;
                worksheet.Cell(row, 5).Value = item.type_anwser;
                worksheet.Cell(row, 6).Value = item.is_fixed;

                // Apply cell styling
                for (int col = 1; col <= 6; col++)
                {
                    var cell = worksheet.Cell(row, col);
                    cell.Style.Alignment.WrapText = true; // Enable wrap text for all cells

                    // Center specific columns
                    if (col == 1 || col == 4 || col == 5 || col == 6)
                    {
                        cell.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;
                    }
                    else
                    {
                        cell.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Left;
                    }

                    // Set vertical alignment for better readability
                    cell.Style.Alignment.Vertical = XLAlignmentVerticalValues.Top;
                }

                row++;
            }

            // Auto-fit columns
            worksheet.Columns().AdjustToContents();

            // Set column widths with wrap text consideration
            worksheet.Column(1).Width = 8; // STT
            worksheet.Column(2).Width = 15; // Code
            worksheet.Column(3).Width = 60; // Question and Answers
            worksheet.Column(4).Width = 15; // Correct Answer
            worksheet.Column(5).Width = 15; // Type
            worksheet.Column(6).Width = 10; // Is Fixed

            // Set row height to auto
            // Set row heights to fit content
            for (int r = 1; r <= row - 1; r++)
            {
                var currentRow = worksheet.Row(r);

                // Title row height
                if (r == 1)
                {
                    currentRow.Height = 30; // Fixed height for title
                    continue;
                }

                // Header row height
                if (r == 2)
                {
                    currentRow.Height = 25; // Fixed height for headers
                    continue;
                }

                // Data rows - calculate height based on content
                double maxLines = 1;
                for (int c = 1; c <= 6; c++)
                {
                    var cell = worksheet.Cell(r, c);
                    if (cell.Value.IsBlank) continue;

                    var text = cell.Value.ToString();
                    var lines = text.Split(new[] { '\n', '\r' }, StringSplitOptions.RemoveEmptyEntries).Length;
                    maxLines = Math.Max(maxLines, lines);
                }

                // Set row height based on content (20 points per line plus padding)
                currentRow.Height = Math.Max(20, maxLines * 20 + 5);
            }

            // Ensure minimum height
            foreach (var worksheetRow in worksheet.Rows())
            {
                if (worksheetRow.Height < 20)
                {
                    worksheetRow.Height = 20;
                }
            }

            using var stream = new MemoryStream();
            workbook.SaveAs(stream);
            stream.Position = 0;

            var fileName = $"DanhSachCauHoi_{DateTime.Now:yyyyMMddHHmmss}.xlsx";
            return this.OK(File(stream.ToArray(),
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                fileName));
        }

        // Helper to set cell text (removes all paragraphs and adds one)
        #region
        private static void SetCellText(TableCell cell, string text)
        {
            cell.RemoveAllChildren<Paragraph>();
            cell.Append(new Paragraph(new Run(new Text(text ?? ""))));
        }
        private static void SetCellTextWithLines(TableCell cell, IEnumerable<string> lines)
        {
            cell.RemoveAllChildren<Paragraph>();
            foreach (var line in lines)
            {
                cell.Append(new Paragraph(new Run(new Text(line ?? ""))));
            }
        }

        class QuestionDto
        {
            public string code { get; set; }
            public string note { get; set; }
            public string anwser { get; set; }
            public string type_anwser { get; set; }
            public string is_fixed { get; set; }
        }
        #endregion

        private static string Normalize(string text)
        {
            if (string.IsNullOrWhiteSpace(text)) return string.Empty;
            // Bỏ HTML
            text = Regex.Replace(text, "<.*?>", "");
            // Lowercase và bỏ khoảng trắng thừa
            return Regex.Replace(text.Trim().ToLower(), @"\s+", " ");
        }
    }
}

