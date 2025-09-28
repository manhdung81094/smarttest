using Contract.Repository.DeThi;
using Contract.Service;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Model.Request.DeThi;
using Model.Table;
using System.Linq;

namespace WebApi.Controllers.DeThi
{
    [Route("api/de-thi")]
    [ApiController]
    //[MustLogged]
    public class DeThiController : BaseController
    {
        private IDeThiService _deThiService;
        private IDeThiChiTietService _deThiChiTietService;
        public DeThiController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._deThiService = _serviceWrapper.DeThi.DeThi;
        }

        [HttpPost, Route("select-by-request")]
        public async Task<ContentResult> SelectByRequestAsync([FromBody] SMT_DeThi_Request request)
        {
            var list = await _deThiService.SelectByRequestAsync(request);
            return this.OK(list);
        }

        [HttpGet, Route("chi-tiet/{id_dethi}")]
        public async Task<ContentResult> SelectQuestionAnswerAsync([FromRoute] int id_dethi)
        {
            var result = await _deThiService.SelectDetail(id_dethi); 
            return this.OK(result);
        }

        [HttpPost, Route("progress")]
        public async Task<ContentResult> ProgressAsync([FromBody] DeThiProgressRequest request)
        {
            request.progress_by = this.GetUserId();
            var update = await _deThiService.ProgressAsync(request);
            return update ? this.OK(update) : this.BadRequest("Thất bại");
        }

        [HttpPost, Route("change-question")]
        public async Task<ContentResult> ChangeQuestionAsync([FromBody] List<DeThiChangeQuestionRequest> request)
        {
            var result = await _deThiService.ChangeQuestionAsync(request);
            return result.is_success ? this.OK(result.message) : this.BadRequest("Thất bại");
        }

        [HttpDelete, Route("{id}")]
        public async Task<ContentResult> DeteleAsync([FromRoute] int id)
        {
            var updates = await _deThiService.DeleteAsync(id);
            return this.OK(updates);
        }

        [HttpPut, Route("delete-multiple")]
        public async Task<ContentResult> DeleteMultipleAsync([FromBody] List<int> ids)
        {
            if (ids.Count() <= 0)
            {
                return this.BadRequest("Chưa có bản ghi được chọn");
            }
            var tasks = ids.Select(g => _deThiService.DeleteAsync(g));
            var result = await Task.WhenAll(tasks);
            return this.OK(result);
        } 
    }
}
