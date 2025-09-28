using Contract.Service.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Service.DeThi
{
    public interface ICauTrucDeThiService : ICRUDService<SMT_CauTrucDe>
    {
        Task<IEnumerable<SMT_CauTrucDe_Vm>> SelectAllVmAsync();
        Task<IEnumerable<SMT_CauTrucDe_Select>> Select();
    }
}
