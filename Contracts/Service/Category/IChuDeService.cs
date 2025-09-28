using Contract.Service.Base;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Table;

namespace Contract.Service.Category
{
    public interface IChuDeService : ICRUDService<SMT_ChuDe>
    {
        Task<IEnumerable<SMT_ChuDe_Vm>> SelectVmAsync(int id_nhomcauhoi);
        Task<FunctionResult<bool>> ImportAsync(IFormFile data, int id_nhomcauhoi);
    }
}