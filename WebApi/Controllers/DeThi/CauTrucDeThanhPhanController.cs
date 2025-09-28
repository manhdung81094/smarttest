using System.Threading.Tasks;
using Contract.Service;
using Contract.Service.DeThi;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Service.DeThi;

namespace WebApi.Controllers.DeThi
{
    [Route("api/[controller]")]
    [ApiController]
    public class CauTrucDeThanhPhanController : BaseController
    {
        private ICauTrucDeThanhPhanService _cauTrucDeThanhPhanService;
        public CauTrucDeThanhPhanController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._cauTrucDeThanhPhanService = _serviceWrapper.DeThi.CauTrucDeThanhPhan;
        }

        [HttpGet, Route("select-by-id-cautrucde")]
        public async Task<ContentResult> SelectByIdCauTrucDe(int id)
        {
            var list = await _cauTrucDeThanhPhanService.SelectByIdCauTrucDe(id);
            return this.OK(list);
        }
    }
}
