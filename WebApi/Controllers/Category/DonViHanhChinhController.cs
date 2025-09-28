using System.Threading.Tasks;
using Contract.Service;
using Contract.Service.Category;
using Microsoft.AspNetCore.Mvc;
using Model.Table;
using WebApi.Filters;
 
namespace WebApi.Controllers.Category
{
    [ApiController]
    [Route("api/don-vi-hanh-chinh")]
    //[MustLogged]

    public class DonViHanhChinhController : BaseController
    {
        private IDonViHanhChinhService _donViHanhChinhService;
        public DonViHanhChinhController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._donViHanhChinhService = _serviceWrapper.Category.DonViHanhChinh;
        } 

        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _donViHanhChinhService.SelectAllAsync();
            return this.OK(list);
        }
    }
}

