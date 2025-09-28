using Contract.Service.DeThi;
using Model.Table;
using Service.Base;

namespace Service.DeThi
{
    public class CauTrucDeThanhPhanSubService : CRUDService<SMT_CauTrucDe_ThanhPhan_Sub>, ICauTrucDeThanhPhanSubService
    {
        public CauTrucDeThanhPhanSubService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.CauTrucDeThanhPhanSub;
        }

        public Task<bool> DeleteByIdCauTrucDeThanhPhan(int id)
        {
            return _repositoryWrapper.DeThi.CauTrucDeThanhPhanSub.DeleteByIdCauTrucDeThanhPhan(id);
        }

        public Task<IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub>> SelectByIdCauTrucDeThanhPhan(int id)
        {
            return _repositoryWrapper.DeThi.CauTrucDeThanhPhanSub.SelectByIdCauTrucDeThanhPhan(id);
        }
    }
}
