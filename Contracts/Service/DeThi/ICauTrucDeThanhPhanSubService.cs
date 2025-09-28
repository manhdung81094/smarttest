using Contract.Service.Base;
using Model.Table;

namespace Contract.Service.DeThi
{
    public interface ICauTrucDeThanhPhanSubService : ICRUDService<SMT_CauTrucDe_ThanhPhan_Sub>
    {
        Task<IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub>> SelectByIdCauTrucDeThanhPhan(int id);
        Task<bool> DeleteByIdCauTrucDeThanhPhan(int id);
    }
}
