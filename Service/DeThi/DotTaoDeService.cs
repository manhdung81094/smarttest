using Contract.Repository.DeThi;
using Microsoft.Extensions.DependencyInjection;
using Model.Base;
using Model.Request.Hub;
using Model.Respone;
using Model.Table;
using Newtonsoft.Json;
using Service.Base;
using Service.Hub;

namespace Service.DeThi
{
    public class DotTaoDeService : CRUDService<SMT_DotTaoDe>, IDotTaoDeService
    {
        ProcessHub _processHub;
        public DotTaoDeService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.DotTaoDe;
            this._processHub = _serviceProvider.GetRequiredService<ProcessHub>();
        }

        public async Task<FunctionResult<bool>> CreateDeThiAsync(int id_dot_tao_de, string progress_id = "")
        {
            var userId = this.GetCurrentUserId();
            var dot_tao_de = await _repositoryWrapper.DeThi.DotTaoDe.SelectByIdAsync(id_dot_tao_de);
            if (dot_tao_de == null)
                return new ErrorResult<bool>("Dữ liệu không hợp lệ!");

            var totalCount = dot_tao_de.so_de * dot_tao_de.so_hoan_vi;
            var hasProgress = !string.IsNullOrWhiteSpace(progress_id);

            ProcessStatusRespone<ProcessStepDataBase> processStatusModel = null;
            ProcessChangedModel processChangedModel = null;

            if (hasProgress)
            {
                processStatusModel = new ProcessStatusRespone<ProcessStepDataBase>();
                processChangedModel = await CreateProcessStatusIniAsync(progress_id, processStatusModel, userId, totalCount);
                if (processChangedModel != null)
                {
                    var step = processStatusModel.steps[0].data;
                    step.is_done = true;
                    step.success = totalCount;
                    step.is_processing = false;
                    processStatusModel.steps[1].data.is_processing = true;
                    await _processHub.OnProcessChangedAsync(processChangedModel);
                }
            }

            // Bước 1: Tạo đề gốc và hoán vị
            var danhSachDeThi = await TaoDeThiAsync(dot_tao_de, userId);

            // Bước 2: Lấy cấu trúc đề và câu hỏi
            var cautrucde = await _repositoryWrapper.DeThi.CauTrucDeThi.SelectByIdAsync(dot_tao_de.id_cautrucde);
            var thanhPhanList = await _repositoryWrapper.DeThi.CauTrucDeThanhPhan.SelectByIdCauTrucDe(dot_tao_de.id_cautrucde);
            var subList = await _repositoryWrapper.DeThi.CauTrucDeThanhPhanSub.SelectVmByCauTrucDeAsync(dot_tao_de.id_cautrucde);
            var all_questions = await LayCauHoiAsync(dot_tao_de, subList);

            // Bước 3: Phân bổ câu hỏi vào đề
            await PhanBoCauHoiAsync(dot_tao_de, cautrucde, thanhPhanList, subList, danhSachDeThi, all_questions, userId, processChangedModel);

            if (processChangedModel != null)
            {
                var step = processStatusModel.steps[1].data;
                step.is_done = true;
                step.is_processing = false;
                processChangedModel.is_finished = true;
                await _processHub.OnProcessChangedAsync(processChangedModel);
            }

            return new SuccessResult<bool>(true);
        }


        #region Tạo đề thi
        private async Task PhanBoCauHoiAsync(
     SMT_DotTaoDe dotTaoDe,
     SMT_CauTrucDe cautrucde,
     IEnumerable<SMT_CauTrucDe_ThanhPhan> thanhPhanList,
     IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub_Vm> subList,
     List<SMT_DeThi> danhSachDeThi,
     Dictionary<int, List<SMT_Question_Answer>> allQuestions,
     string userId,
     ProcessChangedModel processChangedModel = null)
        {
            var deThiSubQuestionDic = new Dictionary<int, int>();
            var deThiGocWithQuestion = new Dictionary<int, Dictionary<SMT_CauTrucDe_ThanhPhan, Dictionary<SMT_CauTrucDe_ThanhPhan_Sub_Vm, List<SMT_Question_Answer>>>>();
            var lockStatus = new SemaphoreSlim(1, 1);
            var random = new Random();

            var deThiGocList = danhSachDeThi.Where(d => d.id_de_goc == 0).ToList();
            var deThiHoanViList = danhSachDeThi.Where(d => d.id_de_goc != 0).ToList();

            // ========== STEP 1: Process đề gốc tuần tự ==========
            foreach (var item in deThiGocList)
            {
                bool isSuccess = true;
                try
                {
                    var questionList = new List<SMT_Question_Answer_WithThanhPhanSub>();
                    var cauTrucTheoDe = new Dictionary<SMT_CauTrucDe_ThanhPhan, Dictionary<SMT_CauTrucDe_ThanhPhan_Sub_Vm, List<SMT_Question_Answer>>>();

                    foreach (var tp in thanhPhanList.OrderBy(t => t.order))
                    {
                        var subs = subList.Where(s => s.id_cautrucde_thanhphan == tp.id)
                                          .OrderBy(s => tp.is_fixed ? s.order : random.Next()).ToList();

                        var subDict = new Dictionary<SMT_CauTrucDe_ThanhPhan_Sub_Vm, List<SMT_Question_Answer>>();

                        foreach (var sub in subs)
                        {
                            if (!allQuestions.TryGetValue(sub.id, out var listQ)) continue;

                            var selected = listQ.OrderBy(_ => random.Next()).Take(sub.so_cau).ToList();
                            if (!dotTaoDe.is_trungcauhoi)
                                listQ.RemoveAll(q => selected.Contains(q));

                            subDict[sub] = selected;

                            questionList.AddRange(selected.Select(q => new SMT_Question_Answer_WithThanhPhanSub
                            {
                                question_answers = q,
                                thanh_phan_sub = sub
                            }));
                        }

                        cauTrucTheoDe[tp] = subDict;
                    }

                    deThiGocWithQuestion[item.id] = cauTrucTheoDe;

                    if (cautrucde.is_trondethi)
                        questionList = questionList.OrderBy(_ => random.Next()).ToList();

                    // Ghi tuần tự subId -> dictionary
                    foreach (var (q, idx) in questionList.Select((q, idx) => (q, idx)))
                    {
                        var subItem = new SMT_DeThi_Sub
                        {
                            id_dethi = item.id,
                            id_cautrucde_thanhphan_sub = q.thanh_phan_sub.id,
                            id_question = q.question_answers.question.id,
                            order = idx,
                            id_goc = 0
                        };
                        subItem.SetInsertInfo(userId);
                        var subId = await _repositoryWrapper.DeThi.DeThiSub.InsertAsync(subItem);

                        // Ghi vào map để đề hoán vị dùng
                        deThiSubQuestionDic[q.question_answers.question.id] = subId;

                        var answers = q.question_answers.answers;
                        var correct = string.Join(",", answers.Where(a => a.is_correct).Select(a => a.display_index));
                        var jsonAnswers = JsonConvert.SerializeObject(answers);
                        var jsonQuestion = JsonConvert.SerializeObject(q.question_answers.question);

                        var chiTiet = new SMT_DeThi_ChiTiet
                        {
                            id_dethi_sub = subId,
                            content_question = jsonQuestion,
                            content_answers = jsonAnswers,
                            correct_index_answer = correct,
                            score = q.question_answers.question.score
                        };
                        chiTiet.SetInsertInfo(userId);
                        await _repositoryWrapper.DeThi.DeThiChiTiet.InsertAsync(chiTiet);
                    }
                }
                catch
                {
                    isSuccess = false;
                }

                if (processChangedModel != null)
                {
                    await lockStatus.WaitAsync();
                    try
                    {
                        var step = ((ProcessStatusRespone<ProcessStepDataBase>)processChangedModel.processStatus).steps[1].data;
                        if (isSuccess) step.success++;
                        else step.error++;
                    }
                    finally { lockStatus.Release(); }

                    await _processHub.OnProcessChangedAsync(processChangedModel);
                }
            }

            // ========== STEP 2: Process đề hoán vị song song ==========
            var tasks = deThiHoanViList.Select(async item =>
            {
                bool isSuccess = true;
                try
                {
                    var questionList = new List<SMT_Question_Answer_WithThanhPhanSub>();

                    if (!deThiGocWithQuestion.TryGetValue(item.id_de_goc, out var gocData))
                    {
                        isSuccess = false;
                        return;
                    }

                    if (cautrucde.is_trondethi)
                    {
                        questionList = gocData.SelectMany(tp => tp.Value)
                            .SelectMany(sub => sub.Value.Select(q => new SMT_Question_Answer_WithThanhPhanSub
                            {
                                question_answers = q,
                                thanh_phan_sub = sub.Key
                            }))
                            .OrderBy(_ => random.Next())
                            .ToList();
                    }
                    else
                    {
                        foreach (var tp in thanhPhanList.OrderBy(t => t.order))
                        {
                            var subs = subList.Where(s => s.id_cautrucde_thanhphan == tp.id)
                                              .OrderBy(s => tp.is_fixed ? s.order : random.Next()).ToList();

                            foreach (var sub in subs)
                            {
                                var gocQuestions = gocData[tp][sub];
                                questionList.AddRange(gocQuestions.Select(q => new SMT_Question_Answer_WithThanhPhanSub
                                {
                                    question_answers = q,
                                    thanh_phan_sub = sub
                                }));
                            }
                        }
                    }

                    var subTasks = questionList.Select(async (q, idx) =>
                    {
                        var subItem = new SMT_DeThi_Sub
                        {
                            id_dethi = item.id,
                            id_cautrucde_thanhphan_sub = q.thanh_phan_sub.id,
                            id_question = q.question_answers.question.id,
                            order = idx,
                            id_goc = deThiSubQuestionDic.TryGetValue(q.question_answers.question.id, out var hoanviId) ? hoanviId : 0
                        };
                        subItem.SetInsertInfo(userId);
                        var subId = await _repositoryWrapper.DeThi.DeThiSub.InsertAsync(subItem);

                        var answers = q.question_answers.answers;
                        var correct = string.Join(",", answers.Where(a => a.is_correct).Select(a => a.display_index));
                        var jsonAnswers = JsonConvert.SerializeObject(answers);
                        var jsonQuestion = JsonConvert.SerializeObject(q.question_answers.question);

                        var chiTiet = new SMT_DeThi_ChiTiet
                        {
                            id_dethi_sub = subId,
                            content_question = jsonQuestion,
                            content_answers = jsonAnswers,
                            correct_index_answer = correct,
                            score = q.question_answers.question.score
                        };
                        chiTiet.SetInsertInfo(userId);
                        await _repositoryWrapper.DeThi.DeThiChiTiet.InsertAsync(chiTiet);
                    });

                    await Task.WhenAll(subTasks);
                }
                catch
                {
                    isSuccess = false;
                }

                if (processChangedModel != null)
                {
                    await lockStatus.WaitAsync();
                    try
                    {
                        var step = ((ProcessStatusRespone<ProcessStepDataBase>)processChangedModel.processStatus).steps[1].data;
                        if (isSuccess) step.success++;
                        else step.error++;
                    }
                    finally { lockStatus.Release(); }

                    await _processHub.OnProcessChangedAsync(processChangedModel);
                }
            });

            await Task.WhenAll(tasks);
        }

        private async Task<List<SMT_DeThi>> TaoDeThiAsync(SMT_DotTaoDe dotTaoDe, string userId)
        {
            var list = new List<SMT_DeThi>();
            int index = 0;

            for (int i = 0; i < dotTaoDe.so_de; i++)
            {
                string soGoc = (index + dotTaoDe.ten_de_sobatdau).ToString().PadLeft(dotTaoDe.ten_de_dodai, '0');
                var deGoc = new SMT_DeThi
                {
                    id_dottaode = dotTaoDe.id,
                    name = $"{dotTaoDe.ten_de_tiento}{soGoc}{dotTaoDe.ten_de_hauto}",
                    is_deleted = false,
                    id_de_goc = 0
                };
                deGoc.SetInsertInfo(userId);
                deGoc.id = await _serviceWrapper.DeThi.DeThi.InsertAsync(deGoc);
                list.Add(deGoc);
                index++;

                for (int j = 1; j < dotTaoDe.so_hoan_vi; j++)
                {
                    string so = (index + dotTaoDe.ten_de_sobatdau).ToString().PadLeft(dotTaoDe.ten_de_dodai, '0');
                    var deHoanVi = new SMT_DeThi
                    {
                        id_dottaode = dotTaoDe.id,
                        name = $"{dotTaoDe.ten_de_tiento}{so}{dotTaoDe.ten_de_hauto}",
                        is_deleted = false,
                        id_de_goc = deGoc.id
                    };
                    deHoanVi.SetInsertInfo(userId);
                    deHoanVi.id = await _serviceWrapper.DeThi.DeThi.InsertAsync(deHoanVi);
                    list.Add(deHoanVi);
                    index++;
                }
            }

            return list;
        }

        private async Task<Dictionary<int, List<SMT_Question_Answer>>> LayCauHoiAsync(SMT_DotTaoDe dotTaoDe, IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub_Vm> subList)
        {
            var result = new Dictionary<int, List<SMT_Question_Answer>>();
            var tasks = subList.Select(async sub =>
            {
                var questions = await _repositoryWrapper.CauHoi.CauHoi.SelectByCauTrucAsync(new CauHoiTheoCauTrucRequest
                {
                    id_chude = sub.id_chude,
                    id_muc_tri_nang = sub.id_mucdo,
                    top = sub.so_cau * dotTaoDe.so_de,
                    type_answer = sub.type_answer,
                });

                var questionIds = questions.Select(q => q.id).ToList();
                var answers = await _repositoryWrapper.CauHoi.CauTraLoi.SelectByQuestionIdsAsync(questionIds);

                List<SMT_Question_Answer> questionAnswers = new List<SMT_Question_Answer>();

                if (sub.type_answer == 3)
                {
                    questionAnswers = questions.Select(q => new SMT_Question_Answer
                    {
                        question = q,
                        answers = answers.Where(a => a.id_question == q.id).ToList()
                    }).ToList();
                }
                if (sub.type_answer == 1 || sub.type_answer == 2)
                {
                    questionAnswers = questions.Select(q => new SMT_Question_Answer
                    {
                        question = q,
                        answers = _serviceWrapper.CauHoi.CauTraLoi.ShuffleWithFixed(answers.Where(a => a.id_question == q.id).OrderBy(g=>g.display_index).ToList())
                    }).ToList();
                }

                result[sub.id] = questionAnswers;
            });

            await Task.WhenAll(tasks);
            return result;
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
                name = "Tạo đề thi",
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
        #endregion

        public Task<IEnumerable<SMT_DotTaoDe>> SelectByRequestAsync(SMT_DotTaoDe_Request request)
        {
            return _repositoryWrapper.DeThi.DotTaoDe.SelectByRequestAsync(request);
        }

    }
}