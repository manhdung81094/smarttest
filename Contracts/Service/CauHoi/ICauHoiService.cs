using Contract.Repository.Base;
using Contract.Service.Base;
using Model.Base;
using Model.Request.CauHoi;
using Model.Respone.CauHoi;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface ICauHoiService : ICRUDService<SMT_Question>
    {
        Task<PagingResult<List<SMT_Question_Answer>>> SelectPagingAsync(CauHoiSelectRequest request);
        Task<FunctionResult<SMT_Question_Answer>> UpdateWithAnswersAsync(SMT_Question_Answer request);
        Task<FunctionResult<bool>>  ImportFromWordAsync(CauHoiImportRequest request,string progress_id);
        Task<SMT_Title> SelectTitleAsync(CauHoiExportRequest request);
        Task<bool> QuestionCheckExistCode(string code);
        Task<List<SMT_Question>> SelectAllQuestionAsync(CauHoiSelectRequest request);
    }
}