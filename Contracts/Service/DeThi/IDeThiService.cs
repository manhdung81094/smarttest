using Contract.Repository.Base;
using Contract.Service.Base;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface IDeThiService : ICRUDService<SMT_DeThi>
    {
        Task<IEnumerable<SMT_DeThi_Vm>> SelectByRequestAsync(SMT_DeThi_Request request); 
        Task<SMT_DeThi_Vm> SelectVmByIdAsync(int id_de_thi); 
        Task<bool> ProgressAsync(DeThiProgressRequest request);
        Task<FunctionResult<int>> ChangeQuestionAsync(List<DeThiChangeQuestionRequest> request); 
        Task<IEnumerable<SMT_DeThi>> SelectByDotTaoDeAsync(int id_dottaode);
        Task<List<SMT_DeThi_Sub_Vm>> SelectDetail(int id_dethi);
    }
}