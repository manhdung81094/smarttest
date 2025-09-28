using Contract.Service.DeThi;
using Model.Respone.DeThi;
using Model.Table;
using Service.Base;

namespace Service.DeThi
{
    public class CauTrucDeThanhPhanService : CRUDService<SMT_CauTrucDe_ThanhPhan>, ICauTrucDeThanhPhanService
    {
        public CauTrucDeThanhPhanService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.CauTrucDeThanhPhan;
        }

        public Task<bool> DeleteByIdCauTrucDe(int id)
        {
            return _repositoryWrapper.DeThi.CauTrucDeThanhPhan.DeleteByIdCauTrucDe(id);
        }

        public Task<IEnumerable<SMT_CauTrucDe_ThanhPhan>> SelectByIdCauTrucDe(int id)
        {
            return _repositoryWrapper.DeThi.CauTrucDeThanhPhan.SelectByIdCauTrucDe(id);
        }
    }
}
