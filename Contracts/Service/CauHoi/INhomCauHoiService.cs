using Contract.Repository.Base;
using Contract.Service.Base;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface INhomCauHoiService : ICRUDService<SMT_NhomCauHoi>
    {
        Task<IEnumerable<SMT_NhomCauHoi_Vm>> SelectAllVmAsync();
        Task<SMT_NhomCauHoi_Vm> SelectVmByIdAsync(int id);
        Task<FunctionResult<bool>> ImportAsync(IFormFile data);
        Task<int> CheckDuplicate(int id_mon, string code, int id);
        Task<SMT_NhomCauHoi> SelectIdNhomCauHoi(int id);
    }
}