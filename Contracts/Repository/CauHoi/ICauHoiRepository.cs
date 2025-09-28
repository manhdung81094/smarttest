using Contract.Repository.Base;
using Model.Base;
using Model.Request.CauHoi;
using Model.Respone.CauHoi;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface ICauHoiRepository : ICRUDRepository<SMT_Question>
    { 
        Task<PagingResult<List<SMT_Question>>> SelectPagingAsync(CauHoiSelectRequest request);
        Task<IEnumerable<SMT_Question>> SelectByCauTrucAsync(CauHoiTheoCauTrucRequest request);
        Task<IEnumerable<SMT_Question>> SelectByDeThiAsync(int id_dethi);
        Task<SMT_Title> SelectTitleAsync(CauHoiExportRequest request);
        Task<bool> QuestionCheckExistCode(string code);
        Task<List<SMT_Question>> SelectAllQuestionAsync(CauHoiSelectRequest request);
    }
}