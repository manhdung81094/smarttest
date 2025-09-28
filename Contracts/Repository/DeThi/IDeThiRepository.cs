using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDeThiRepository : ICRUDRepository<SMT_DeThi>
    {
        Task<IEnumerable<SMT_DeThi_Vm>> SelectByRequestAsync(SMT_DeThi_Request request);
        Task<SMT_DeThi_Vm> SelectVmByIdAsync(int id_de_thi);
        Task<bool> ProgressAsync(DeThiProgressRequest request);
        Task<int> ChangeQuestionAsync(List<DeThiChangeQuestionRequest> request, string user_id);
        Task<IEnumerable<SMT_DeThi>> SelectByDotTaoDeAsync(int id_dottaode); 
    }
}