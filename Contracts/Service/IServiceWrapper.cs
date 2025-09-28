
using Contract.Repository.Category;
using Contract.Repository.CauHoi;
using Contract.Repository.DeThi;
using Contract.Repository.QuyetDinh;
using Contract.Service.Base;
using Contract.Service.Cache;
using Contract.Service.Category;
using Contract.Service.Core; 
using Microsoft.AspNetCore.Http;

namespace Contract.Service
{
    public interface IServiceWrapper
    { 
        ICoreSerivceWrapper Core { get; }
        ICategoryServiceWrapper Category { get; }
        IQuyetDinhServiceWrapper QuyetDinh { get; }
        ICauHoiServiceWrapper CauHoi { get; }
        IDeThiServiceWrapper DeThi { get; }
        ICacheService Cache { get; }
        ICacheKeyService CacheKey { get; }  
        IHttpContextAccessor _httpContextAccessor { get; }  
    }
}

