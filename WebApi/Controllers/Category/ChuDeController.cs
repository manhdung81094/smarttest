using System.Linq;
using System.Threading.Tasks;
using Contract.Service;
using Contract.Service.Category;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Model.Request.Category;
using Model.Table;
using WebApi.Filters;

namespace WebApi.Controllers.Category
{
    [ApiController]
    [Route("api/chu-de")]
    //[MustLogged]

    public class ChuDeController : BaseController
    {
        private IChuDeService _chuDeService;
        public ChuDeController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._chuDeService = _serviceWrapper.Category.ChuDe;
        }

        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _chuDeService.SelectAllAsync();
            return this.OK(list);
        }

        [HttpGet("select-vm/{id_nhomcauhoi}")]
        public async Task<ContentResult> SelectVmAsync([FromRoute] int id_nhomcauhoi)
        {
            var list = await _chuDeService.SelectVmAsync(id_nhomcauhoi);
            if (list.Any())
            {
                var muc_tri_nangs = await _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByNhomAsync(id_nhomcauhoi);
                foreach (var item in list)
                {
                    item.muc_tri_nangs = muc_tri_nangs.Where(g => g.id_chude == item.id).ToList();
                }
            }
            return this.OK(list);
        }

        [HttpPost]
        public async Task<ContentResult> InsertAsync([FromBody] SMT_ChuDe model)
        {
            model.SetInsertInfo(this.GetUserId());
            model.id = await _chuDeService.InsertAsync(model);
            return model.id > 0 ? this.OK(model) : this.BadRequest();
        }

        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromBody] SMT_ChuDe model)
        {
            var obj = await _chuDeService.SelectByIdAsync(model.id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            obj.name = model.name;
            obj.note = model.note;
            obj.parent_id = model.parent_id;
            obj.status = model.status;
            obj.id_nhomcauhoi = model.id_nhomcauhoi;
            obj.SetUpdateInfo(this.GetUserId());
            var isUpdated = await _chuDeService.UpdateAsync(obj);
            return isUpdated ? this.OK(obj) : this.BadRequest();
        }

        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _chuDeService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _chuDeService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }

        [HttpPost, Route("import")]
        public async Task<ContentResult> ImportAsync([FromForm] ChuDeImportRequest request)
        {
            var result = await _chuDeService.ImportAsync(request.data, request.id_nhomcauhoi);
            return result.is_success ? this.OK(result) : this.BadRequest("Không thành công!");
        }

        [HttpPost("select-by-type-answer")]
        public async Task<ContentResult> SelectByTypeAnswerAsync([FromBody] ChuDeRequest request)
        {
            var list = await _chuDeService.SelectVmAsync(request.id_nhomcauhoi);
            if (list.Any())
            {
                var muc_tri_nangs = await _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByTypeAnswerAsync(request.id_nhomcauhoi,request.type_answer);
                foreach (var item in list)
                {
                    item.muc_tri_nangs = muc_tri_nangs.Where(g => g.id_chude == item.id).ToList();
                }
            }
            return this.OK(list);
        }

        public class ChuDeImportRequest
        {
            public IFormFile data { get; set; }
            public int id_nhomcauhoi { get; set; }
        }
    }
}

