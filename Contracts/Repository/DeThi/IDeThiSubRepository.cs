using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDeThiSubRepository : ICRUDRepository<SMT_DeThi_Sub>
    {
        Task<IEnumerable<SMT_DeThi_Sub>> SelectByDeThiAsync(int id_dethi);
        Task<IEnumerable<SMT_DeThi_Sub>> SelectHoanViByIdGocAsync(int id_dethi_sub);
    }
}