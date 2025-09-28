using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDotTaoDeRepository : ICRUDRepository<SMT_DotTaoDe>
    {
        Task<IEnumerable<SMT_DotTaoDe>> SelectByRequestAsync(SMT_DotTaoDe_Request request);     
    }
}