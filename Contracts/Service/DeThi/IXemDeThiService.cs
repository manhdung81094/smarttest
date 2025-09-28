using Contract.Service.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IXemDeThiService : IBaseService
    {
        Task<string> SelectXemDeThiAsync(SMT_XemDeThi_Request request);

        Task<string> SelectDeThiByIdAsync(SMT_XemDeThi_Request request);
    }
}