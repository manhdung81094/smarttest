using Contract.Service.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Service.DeThi
{
    public interface ICauTrucDeThanhPhanService : ICRUDService<SMT_CauTrucDe_ThanhPhan>
    {
        Task<IEnumerable<SMT_CauTrucDe_ThanhPhan>> SelectByIdCauTrucDe(int id);
        Task<bool> DeleteByIdCauTrucDe(int id);
    }
}
