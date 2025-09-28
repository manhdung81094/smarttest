using System.Linq;
using System.Threading.Tasks;
using Contract.Service;
using Contract.Service.Category;
using Microsoft.AspNetCore.Mvc;
using WebApi.Filters;

namespace WebApi.Controllers.Category
{
    [ApiController]
    [Route("api/hoc-ky-dang-ky")]
    //[MustLogged]

    public class HocKyDangKyController : BaseController
    {
        private IHocKyDangKyService _hocKyDangKyService;
        public HocKyDangKyController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._hocKyDangKyService = _serviceWrapper.Category.HocKyDangKy;
        }

        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _hocKyDangKyService.SelectAllAsync();
            return this.OK(list.OrderByDescending(x=>x.dot).ToList());
        }
       
    }
}

