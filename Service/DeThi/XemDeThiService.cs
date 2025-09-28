using Contract.Repository.DeThi;
using Model.Common;
using Model.Table;
using Newtonsoft.Json;
using Service.Base;
using System.Reflection.Emit;
using System.Text;

namespace Service.DeThi
{
    public class XemDeThiService : BaseService, IXemDeThiService
    {
        readonly IXemDeThiRepository _xemDeThiRepository;
        private string html;
        public XemDeThiService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._xemDeThiRepository = _repositoryWrapper.DeThi.XemDeThi;
            var filePath = Path.Combine(Directory.GetCurrentDirectory(), "Assets/Templates/DeThi", "deThi.html");

            if (File.Exists(filePath))
            {
                this.html = File.ReadAllText(filePath);
            }
        }

        public async Task<string> SelectDeThiByIdAsync(SMT_XemDeThi_Request request)
        {
            var de_thi = await _serviceWrapper.DeThi.DeThi.SelectVmByIdAsync(request.id_de_thi);
            string finalContent = "";
            if (!request.is_dap_an)
            {
                var list = await _xemDeThiRepository.SelectDeThiByIdAsync(request.id_de_thi);
                if (list == null || !list.Any())
                {
                    return null;
                }
                try
                {
                    var result = new List<OutputModel>();
                    string subject = de_thi.ten_mon ?? "";
                    string maDeThi = de_thi.name ?? "";
                    int stt = 1;
                    foreach (var item in list)
                    {
                        var q = JsonConvert.DeserializeObject<QuestionContent>(item.question);
                        var aList = JsonConvert.DeserializeObject<List<AnswerContent>>(item.answers);

                        var output = new OutputModel
                        {
                            question = q.content,
                            stt = stt++,
                            score = item.score,
                            answer = new List<string>()
                        };

                        foreach (var a in aList)
                        {
                            output.answer.Add(a.content);
                        }

                        result.Add(output);
                    }
                    string path = Path.Combine(Directory.GetCurrentDirectory(), "Assets/Templates/DeThi", "Template.html");
                    string html = File.ReadAllText(path);
                    var contentHtml = new StringBuilder();
                    string htmlTemplate = @"
                        <div class='question'>
                            <div class='question-title'>
                            Câu {stt} ({score} điểm): {question}
                            </div>
                            <div class='answers'>
                            {answer}
                            </div>
                        </div>";

                    foreach (var q in result)
                    {
                        var answerHtml = new StringBuilder();

                        if (q.answer.Count > 1)
                        {
                            for (int i = 0; i < q.answer.Count; i++)
                            {
                                char label = (char)('A' + i);
                                string answerText = q.answer[i];
                                answerHtml.AppendLine($"<div class='answer'><span>{label}.</span> {answerText}</div>");
                            }

                            string filledHtml = htmlTemplate
                                .Replace("{stt}", q.stt.ToString())
                                .Replace("{score}", q.score.ToString())
                                .Replace("{question}", q.question)
                                .Replace("{answer}", answerHtml.ToString());

                            contentHtml.AppendLine(filledHtml);
                        }
                        else
                        {
                            string filledHtml = htmlTemplate
                               .Replace("{stt}", q.stt.ToString())
                               .Replace("{score}", q.score.ToString())
                               .Replace("{question}", q.question)
                               .Replace("{answer}", "");
                            contentHtml.AppendLine(filledHtml);
                        }
                    }


                    finalContent = html.Replace("{data}", contentHtml.ToString());
                    finalContent = finalContent.Replace("{subject}", subject);
                    finalContent = finalContent.Replace("{ma-de-thi}", maDeThi);
                    finalContent = finalContent.Replace("{thoi-gian-lam-bai}", de_thi.duration);
                    finalContent = finalContent.Replace("{ca-thi}", de_thi.ca_thi);
                    finalContent = finalContent.Replace("{ngay-thi}", de_thi.ngay_thi.HasValue ? de_thi.ngay_thi.Value.ToString("dd/MM/yyyy") : "");
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            else
            {
                var list = await _xemDeThiRepository.SelectDeThiByIdAsync(request.id_de_thi);
                if (list == null || !list.Any())
                {
                    return null;
                }
                try
                {
                    var result = new List<AnswerModel>();
                    string subject = list.FirstOrDefault().name ?? "";
                    string maDeThi = list.FirstOrDefault().id_de_goc.ToString() ?? "";
                    int stt = 1;
                    foreach (var item in list)
                    {
                        var q = JsonConvert.DeserializeObject<QuestionContent>(item.question);
                        var aList = JsonConvert.DeserializeObject<List<AnswerContent>>(item.answers);
                        var answer = aList.FirstOrDefault(a => a.is_correct);

                        var output = new AnswerModel
                        {
                            question = q.content,
                            stt = stt++,
                            score = item.score,
                            answer = answer,
                            type_answer = q.type_answer,
                        };

                        result.Add(output);
                    }
                    string path = Path.Combine(Directory.GetCurrentDirectory(), "Templates", "DapAn.html");
                    string html = File.ReadAllText(path);
                    var contentHtml = new StringBuilder();
                    string htmlTemplate = @"
                        <table border='1' cellspacing='0' cellpadding='8' style='width:50%; border-collapse: collapse; table-layout: fixed;'>
                            <tr>
                                <td style='width:50%; vertical-align:top; word-wrap:break-word;'>
                                    <strong>Câu {stt} ({score} điểm)</strong><br/>
                                </td>
                                <td style='width:50%; vertical-align:top; word-wrap:break-word;'>
                                    {answer}
                                </td>
                            </tr>
                        </table>";


                    foreach (var q in result)
                    {
                        if (q.type_answer == 3)
                        {
                            var answerHtml = new StringBuilder();
                            string filledHtml = htmlTemplate
                                .Replace("{stt}", q.stt.ToString())
                                .Replace("{score}", q.score.ToString())
                                .Replace("{answer}", q?.answer?.content ?? "");
                            contentHtml.AppendLine(filledHtml);
                        }

                        if (q.type_answer == 1 || q.type_answer == 2)
                        {
                            if (q.answer == null)
                            {
                                string htmlTemp = htmlTemplate
                                .Replace("{stt}", q.stt.ToString())
                                .Replace("{score}", q.score.ToString())
                                .Replace("{answer}", "");
                                contentHtml.AppendLine(htmlTemp);
                            }
                            else
                            {
                                var answerHtml = new StringBuilder();
                                // Convert index 0 -> A, 1 -> B, etc.
                                char label = (char)('A' + q.answer.display_index);
                                //string answerText = q.answer.content;
                                answerHtml.AppendLine($"<div class='answer'><span>{label}</span></div>");
                                string filledHtml = htmlTemplate
                                    .Replace("{stt}", q.stt.ToString())
                                    .Replace("{score}", q.score.ToString())
                                    .Replace("{answer}", answerHtml.ToString());
                                contentHtml.AppendLine(filledHtml);
                            }
                        }
                    }

                    finalContent = html.Replace("{data}", contentHtml.ToString());
                    finalContent = finalContent.Replace("{subject}", subject);
                    finalContent = finalContent.Replace("{ma-de-thi}", maDeThi);
                    finalContent = finalContent.Replace("{thoi-gian-lam-bai}", de_thi.duration);
                    finalContent = finalContent.Replace("{ca-thi}", de_thi.ca_thi);
                    finalContent = finalContent.Replace("{ngay-thi}", de_thi.ngay_thi.HasValue ? de_thi.ngay_thi.Value.ToString("dd/MM/yyyy") : "");
                }
                catch (Exception ex)
                {
                    throw ex;
                }
            }
            return finalContent;
        }

        public async Task<string> SelectXemDeThiAsync(SMT_XemDeThi_Request request)
        {
            try
            {
                if (string.IsNullOrEmpty(this.html))
                {
                    return "Mẫu đề thi không tìm thấy hoặc trống.";
                }

                var deThi = await _xemDeThiRepository.SelectXemDeThiAsync(
                  new SMT_XemDeThi_Request
                  {
                      id_de_thi = request.id_de_thi,
                  }
                );
                if (!deThi.Any())
                {
                    return "Không có dữ liệu";
                }
                var examData = deThi.First();
                var htmlContent = html.Replace("A001", examData.id_de_thi.ToString());
                return htmlContent;
            }
            catch (Exception ex)
            {
                return $"Lỗi server: {ex.Message}";
            }
        }
        public class OutputModel
        {
            public string question { get; set; }
            public int stt { get; set; }
            public decimal score { get; set; }
            public List<string> answer { get; set; }
        }
        public class AnswerModel
        {
            public string question { get; set; }
            public int stt { get; set; }
            public decimal score { get; set; }
            public AnswerContent answer { get; set; }
            public int type_answer { get; set; }
        }
    }
}