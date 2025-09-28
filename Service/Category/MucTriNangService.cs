using Contract.Repository.Category;
using Contract.Service.Category; 
using Model.Table;
using Service.Base;

namespace Service.Category
{
    public class MucTriNangService : CRUDServiceWithCache<SMT_MucDo>, IMucTriNangService
    { 
        public MucTriNangService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.Category.MucTriNang; 
        }
     
        protected override void ConfigKey()
        {
            this._cacheKey = _serviceWrapper.CacheKey.GetMucTriNangCacheKey();
            this._itemKeyField = "id";
        }
    }
}