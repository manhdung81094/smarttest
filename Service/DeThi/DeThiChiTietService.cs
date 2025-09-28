
using Contract.Repository.DeThi; 
using Model.Table;
using Service.Base;

namespace Service.DeThi
{
    public class DeThiChiTietService : CRUDService<SMT_DeThi_ChiTiet>, IDeThiChiTietService
    {
        public DeThiChiTietService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.DeThiChiTiet;
        }

        public Task<IEnumerable<SMT_DeThi_ChiTiet>> SelectByDeThi(int id_dethi)
        {
            return _repositoryWrapper.DeThi.DeThiChiTiet.SelectByDeThiAsync(id_dethi);
        }
    }
}