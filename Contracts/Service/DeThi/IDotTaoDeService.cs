using Contract.Repository.Base;
using Contract.Service.Base;
using Model.Base;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDotTaoDeService : ICRUDService<SMT_DotTaoDe>
    {
        Task<IEnumerable<SMT_DotTaoDe>> SelectByRequestAsync(SMT_DotTaoDe_Request request);
        Task<FunctionResult<bool>> CreateDeThiAsync(int id_dot_tao_de, string progress_id = ""); 
    }
}