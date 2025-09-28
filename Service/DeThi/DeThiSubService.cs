 
using Contract.Repository.DeThi; 
using Model.Table;
using Service.Base;

namespace Service.DeThi
{
    public class DeThiSubService : CRUDService<SMT_DeThi_Sub>, IDeThiSubService
    {
        public DeThiSubService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.DeThiSub;
        } 
    }
}