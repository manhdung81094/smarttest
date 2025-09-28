using Contract.Repository.Base;
using Contract.Service.Base;
using Model.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDeThiChiTietService : ICRUDService<SMT_DeThi_ChiTiet>
    {
        Task<IEnumerable<SMT_DeThi_ChiTiet>> SelectByDeThi(int id_dethi);
    }
}