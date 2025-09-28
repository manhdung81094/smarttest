using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.Category
{
    public interface IChuDeRepository : ICRUDRepository<SMT_ChuDe>
    { 
        Task<IEnumerable<SMT_ChuDe_Vm>> SelectVmAsync(int id_nhomcauhoi);
    }
}