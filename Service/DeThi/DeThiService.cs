
using Common;
using Contract.Repository.DeThi;
using Dapper;
using DocumentFormat.OpenXml.EMMA;
using Model.Base;
using Model.Respone.DeThi;
using Model.Table;
using Newtonsoft.Json;
using Service.Base;

namespace Service.DeThi
{
    public class DeThiService : CRUDService<SMT_DeThi>, IDeThiService
    {
        public DeThiService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.DeThi;
        }

        public async Task<FunctionResult<int>> ChangeQuestionAsync(List<DeThiChangeQuestionRequest> request)
        {
            try
            {
                if (request.Any())
                {
                    var userId = this.GetCurrentUserId();
                    var tasks = request.Select(async (g) =>
                    {
                        var question = JsonConvert.DeserializeObject<SMT_Question>(g.model.content_question);
                        var answers = JsonConvert.DeserializeObject<List<SMT_Answer>>(g.model.content_answers);
                        if (g.is_save)
                        { 
                            question.SetInsertInfo(userId);
                            question.id = await _repositoryWrapper.CauHoi.CauHoi.InsertAsync(question);
                            if (answers != null && answers.Any())
                            { 
                                var insertedAnswers = await Task.WhenAll(answers.Select(async answer =>
                                {
                                    answer.SetInsertInfo(userId);
                                    answer.id_question = question.id;
                                    answer.id = await _repositoryWrapper.CauHoi.CauTraLoi.InsertAsync(answer);
                                    return answer;
                                }));
                                g.model.content_answers = JsonConvert.SerializeObject(insertedAnswers);
                            }
                            g.model.content_question = JsonConvert.SerializeObject(question);
                        } 


                        var sub = await _repositoryWrapper.DeThi.DeThiSub.SelectByIdAsync(g.model.id_dethi_sub);
                        var chi_tiet = await _repositoryWrapper.DeThi.DeThiChiTiet.SelectByIdAsync(g.model.id);
                        
                        if (sub != null)
                        {
                            sub.is_edit = true;
                            sub.content_edit +=
                                JsonConvert.SerializeObject(new { modify_time = DateTime.Now, modify_by = userId, content = $"Thay đổi câu hỏi (id_question) từ {sub.id_question} => {question.id}" });
                            sub.id_question = question.id;
                            sub.SetUpdateInfo(userId);
                            await _repositoryWrapper.DeThi.DeThiSub.UpdateAsync(sub);

                            if (chi_tiet != null)
                            {
                                chi_tiet.content_question = g.model.content_question;
                                chi_tiet.content_answers = g.model.content_answers;
                                chi_tiet.correct_index_answer = g.model.correct_index_answer;
                                chi_tiet.score = g.model.score;
                                chi_tiet.SetUpdateInfo(userId);
                                await _repositoryWrapper.DeThi.DeThiChiTiet.UpdateAsync(chi_tiet);
                            }
                            else
                            {
                                g.model.SetInsertInfo(userId);
                                await _repositoryWrapper.DeThi.DeThiChiTiet.InsertAsync(g.model);
                            }
                        }

                        var sub_hoanvi = await _repositoryWrapper.DeThi.DeThiSub.SelectHoanViByIdGocAsync(g.model.id_dethi_sub);
                        if (sub_hoanvi.Any())
                        {
                            foreach (var itemSub in sub_hoanvi)
                            {
                                itemSub.id_question = question.id;
                                itemSub.is_edit = true;
                                itemSub.content_edit += JsonConvert.SerializeObject(new
                                {
                                    modify_time = DateTime.Now,
                                    modify_by = userId,
                                    content = $"Cập nhật theo đề gốc: id_question => {question.id}"
                                });
                                itemSub.SetUpdateInfo(userId);
                                await _repositoryWrapper.DeThi.DeThiSub.UpdateAsync(itemSub);

                                var hoanviChiTiet = await _repositoryWrapper.DeThi.DeThiChiTiet.SelectByDeThiSubIdAsync(itemSub.id);
                                if (hoanviChiTiet != null)
                                {
                                    hoanviChiTiet.content_question = g.model.content_question;
                                    hoanviChiTiet.content_answers = g.model.content_answers;
                                    hoanviChiTiet.correct_index_answer = g.model.correct_index_answer;
                                    hoanviChiTiet.score = g.model.score;
                                    hoanviChiTiet.SetUpdateInfo(userId);
                                    await _repositoryWrapper.DeThi.DeThiChiTiet.UpdateAsync(hoanviChiTiet);
                                }
                            }
                        }

                    }).ToList(); 

                    await Task.WhenAll(tasks);
                }
            }
            catch (Exception e)
            {
                return new ErrorResult<int>($"Lỗi: {e.Message}");
            }

            return new SuccessResult<int>("Thành công!");
        }

        public Task<bool> ProgressAsync(DeThiProgressRequest request)
        {
            return _repositoryWrapper.DeThi.DeThi.ProgressAsync(request);
        }

        public Task<IEnumerable<SMT_DeThi>> SelectByDotTaoDeAsync(int id_dottaode)
        {
            return _repositoryWrapper.DeThi.DeThi.SelectByDotTaoDeAsync(id_dottaode);
        }

        public async Task<List<SMT_DeThi_Sub_Vm>> SelectDetail(int id_dethi)
        {
            var subTask = _repositoryWrapper.DeThi.DeThiSub.SelectByDeThiAsync(id_dethi);
            var chiTietTask = _repositoryWrapper.DeThi.DeThiChiTiet.SelectByDeThiAsync(id_dethi);
            await Task.WhenAll(subTask, chiTietTask);
            var result = new List<SMT_DeThi_Sub_Vm>();
            var subs = subTask.Result;
            var chiTiets = chiTietTask.Result;
            if (subs.Any())
            {
                result = subs.MapList<SMT_DeThi_Sub, SMT_DeThi_Sub_Vm>().ToList();
                result.ForEach(g =>
                {
                    g.chi_tiet = chiTiets.FirstOrDefault(p => p.id_dethi_sub == g.id) ?? new SMT_DeThi_ChiTiet();
                });
            }
            return result;
        }

        public Task<IEnumerable<SMT_DeThi_Vm>> SelectByRequestAsync(SMT_DeThi_Request request)
        {
            return _repositoryWrapper.DeThi.DeThi.SelectByRequestAsync(request);
        }
        public Task<SMT_DeThi_Vm> SelectVmByIdAsync(int id_de_thi)
        {
            return _repositoryWrapper.DeThi.DeThi.SelectVmByIdAsync(id_de_thi);
        } 
    }
}