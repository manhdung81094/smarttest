using Contract.Service.Category;
using Model.Table;
using Service.Base;

namespace Service.Category
{
    public class HocKyDangKyService : CRUDService<PLAN_HocKyDangKy>, IHocKyDangKyService
    {
        public HocKyDangKyService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.Category.HocKyDangKy;
        }
 
    }
}