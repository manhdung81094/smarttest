using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDeThiChiTietRepository : ICRUDRepository<SMT_DeThi_ChiTiet>
    {
        Task<IEnumerable<SMT_DeThi_ChiTiet>> SelectByDeThiAsync(int id_dethi);
        Task<SMT_DeThi_ChiTiet> SelectByDeThiSubIdAsync(int id_dethi_sub);
    }
}