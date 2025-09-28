using Contract.Repository.Base;
using Model.Respone.DeThi;
using Model.Table; 

namespace Contract.Repository.DeThi
{
    public interface IXemDeThiRepository : ICRUDRepository<SMT_XemDeThi>
    {
        Task<IEnumerable<SMT_XemDeThi>> SelectXemDeThiAsync(SMT_XemDeThi_Request request);  
        Task<IEnumerable<SMT_InDeThi_Response>> SelectDeThiByIdAsync(int id); 
    }
}