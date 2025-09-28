using Contract.Repository.Category;
using Contract.Service.Category; 
using Model.Table;
using Service.Base;

namespace Service.Category
{
    public class DonViHanhChinhService : CRUDServiceWithCache<HR_DM_DONVIQUANLY>, IDonViHanhChinhService
    { 
        public DonViHanhChinhService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.Category.DonViHanhChinh; 
        }

         protected override void ConfigKey()
        {
            this._cacheKey = _serviceWrapper.CacheKey.GetDonViHanhChinhCacheKey();
            this._itemKeyField = "id_dv";
        }
    }
}