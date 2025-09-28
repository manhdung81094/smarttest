using Contract.Repository.CauHoi;
using Contract.Repository.DeThi;
using Contract.Repository.QuyetDinh;
using Contract.Service;
using Contract.Service.Cache;
using Contract.Service.Category;
using Contract.Service.Core;
using Contract.Service.DeThi;
using Microsoft.AspNetCore.Http;
using Service.Cache;
using Service.Caching;
using Service.Category;
using Service.CauHoi;
using Service.Core;
using Service.DeThi;
using Service.QuyetDinh;

namespace Service
{
    public class ServiceWrapper : IServiceWrapper
    {
        private IServiceProvider _serviceProvider;
        private ICoreSerivceWrapper _coreSerivceWrapper;
        private ICategoryServiceWrapper _categoryServiceWrapper;
        private IQuyetDinhServiceWrapper _quyetDinhServiceWrapper;
        private ICauHoiServiceWrapper _cauHoiServiceWrapper;
        private IDeThiServiceWrapper _dethiServiceWrapper;

        private ICacheService _cacheService;
        private ICacheKeyService _cacheKeyService;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public ServiceWrapper(IServiceProvider serviceProvider, IHttpContextAccessor httpContextAccessor)
        {
            this._httpContextAccessor = httpContextAccessor;
            this._serviceProvider = serviceProvider;
        }
        IHttpContextAccessor IServiceWrapper._httpContextAccessor => _httpContextAccessor;

        public ICoreSerivceWrapper Core => _coreSerivceWrapper ??= new CoreServiceWrapper(_serviceProvider);

        public ICategoryServiceWrapper Category => _categoryServiceWrapper ??= new CategoryServiceWrapper(_serviceProvider);
        public IQuyetDinhServiceWrapper QuyetDinh => _quyetDinhServiceWrapper ??= new QuyetDinhServiceWrapper(_serviceProvider);

        public ICacheService Cache => _cacheService ??= new RedisCacheService();

        public ICacheKeyService CacheKey => _cacheKeyService ??= new CacheKeyService();

        public ICauHoiServiceWrapper CauHoi => _cauHoiServiceWrapper ??= new CauHoiServiceWrapper(_serviceProvider);

        public IDeThiServiceWrapper DeThi => _dethiServiceWrapper ??= new DeThiServiceWrapper(_serviceProvider);
    }
}
