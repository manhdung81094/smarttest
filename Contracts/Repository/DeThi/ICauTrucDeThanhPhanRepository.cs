using Contract.Repository.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface ICauTrucDeThanhPhanRepository : ICRUDRepository<SMT_CauTrucDe_ThanhPhan>
    {
        Task<IEnumerable<SMT_CauTrucDe_ThanhPhan>> SelectByIdCauTrucDe(int id);
        Task<bool> DeleteByIdCauTrucDe(int id);
    }
}
