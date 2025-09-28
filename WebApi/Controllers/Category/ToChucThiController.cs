using System.Linq;
using System.Threading.Tasks;
using Contract.Service;
using Contract.Service.Category;
using Microsoft.AspNetCore.Mvc;
using Model.Table;
using WebApi.Filters;
 
namespace WebApi.Controllers.Category
{
    [ApiController]
    [Route("api/to-chuc-thi")]
    //[MustLogged]

    public class ToChucThiController : BaseController
    {
        private IToChucThiService _toChucThiService;
        public ToChucThiController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._toChucThiService = _serviceWrapper.Category.ToChucThi;
        }

        [HttpPost,Route("select-vm")]
        public async Task<ContentResult> SelectAsync(ThongTinToChucThiRequest request)
        {
            var list = await _toChucThiService.SelectAsync(request); 
            return this.OK(list);
        } 
    }
}

