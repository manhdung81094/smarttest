using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Contract.Repository.CauHoi;
using Contract.Repository.QuyetDinh;
using Contract.Service;
using Contract.Service.Category;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Model.Request.CauHoi;
using Model.Table;
using WebApi.Filters;

namespace WebApi.Controllers.CauHoi
{
    [ApiController]
    [Route("api/nhom-cau-hoi")]
    //[MustLogged]

    public class NhomCauHoiController : BaseController
    {
        private INhomCauHoiService _nhomCauHoiService;
        public NhomCauHoiController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._nhomCauHoiService = _serviceWrapper.CauHoi.NhomCauHoi;
        }

        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _nhomCauHoiService.SelectAllAsync();
            return this.OK(list);
        }

        [HttpGet, Route("select-id-nhom-cau-hoi/{id}")]
        public async Task<ContentResult> SelectIdNhomCauHoi(int id)
        {
            var list = await _nhomCauHoiService.SelectIdNhomCauHoi(id);
            return this.OK(list);
        }

        [HttpGet, Route("select-vm-all")]
        public async Task<ContentResult> SelectAllVmAsync()
        {
            var list = await _nhomCauHoiService.SelectAllVmAsync();
            return this.OK(list);
        }

        [HttpGet("{id}")]
        public async Task<ContentResult> SelectVmByIdAsync(int id)
        {
            var obj = await _nhomCauHoiService.SelectVmByIdAsync(id);
            if (obj != null)
            {
                obj.muc_tri_nangs = (await _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByNhomAsync(obj.id)).ToList();
            }
            return this.OK(obj);
        }

        [HttpPost]
        public async Task<ContentResult> InsertAsync([FromBody] SMT_NhomCauHoi model)
        {
            var checkDuplicate = await _serviceWrapper.CauHoi.NhomCauHoi.CheckDuplicate(model.id_mon, model.code, 0);
            if (checkDuplicate > 0)
            {
                return this.BadRequest("Trùng mã hoặc môn học đã tồn tại bộ câu hỏi");
            }
            model.SetInsertInfo(this.GetUserId());
            model.id = await _nhomCauHoiService.InsertAsync(model);
            return model.id > 0 ? this.OK(model) : this.BadRequest();
        }

        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromBody] SMT_NhomCauHoi model)
        {
            var obj = await _nhomCauHoiService.SelectByIdAsync(model.id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");

            var checkDuplicate = await _serviceWrapper.CauHoi.NhomCauHoi.CheckDuplicate(model.id_mon, model.code, model.id);
            if (checkDuplicate > 0)
            {
                return this.BadRequest("Trùng mã hoặc môn học đã tồn tại bộ câu hỏi");
            }

            obj.id_mon = model.id_mon;
            obj.name = model.name;
            obj.note = model.note;
            obj.code = model.code;
            obj.status = model.status;
            obj.SetUpdateInfo(this.GetUserId());
            var isUpdated = await _nhomCauHoiService.UpdateAsync(obj);
            return isUpdated ? this.OK(obj) : this.BadRequest();
        }

        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _nhomCauHoiService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _nhomCauHoiService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }

        [HttpPost, Route("import")]
        [Consumes("multipart/form-data")]
        public async Task<ContentResult> ImportAsync([FromForm] UploadFileModel request)
        {
            var result = await _nhomCauHoiService.ImportAsync(request.File);
            return result.is_success ? this.OK(result) : this.BadRequest("Không thành công!");
        }

        [HttpPost, Route("muc-tri-nang-inserts")]
        public async Task<ContentResult> InsertMucTriNangsAsync([FromBody] List<SMT_NhomCauHoi_MucTriNang> list)
        {
            if (!list.Any())
            {
                return this.BadRequest("Dữ liệu không hợp lệ");
            }
            var tasks = list.Select(g =>
            {
                var id = _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.CheckExistsData(g.id_nhomcauhoi, g.id_muctrinang);
                if (id > 0)
                {
                    var isUpdated = _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.UpdateDataDeleted(id, g.id_nhomcauhoi, g.id_muctrinang);
                    return Task.FromResult(id); // Explicitly wrap the result in a Task
                }

                g.SetInsertInfo(this.GetUserId());
                return _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.InsertAsync(g);
            }).ToList();
            var result = await Task.WhenAll(tasks);
            return this.OK(result);
        }

        [HttpGet, Route("muc-tri-nang-select/{id_nhomcauhoi}")]
        public async Task<ContentResult> SelectMucTriNangByNhomAsync([FromRoute] int id_nhomcauhoi)
        {
            var result = _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByNhomAsync(id_nhomcauhoi);
            return this.OK(result);
        }

        [HttpDelete, Route("muc-tri-nang-delete/{id}")]
        public async Task<ContentResult> DeleteMucTriNangAsync([FromRoute] int id)
        {
            var obj = await _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByIdAsync(id);
            if (obj == null)
            {
                return this.BadRequest("Dữ liệu không hợp lệ");
            }
            var result = await _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.DeleteAsync(id);
            return this.OK(result);
        }

        [HttpPut, Route("bo-cau-hoi-delete")]
        public async Task<ContentResult> DelelteBoCauHoiAsync([FromBody] NhomCauHoiMucTriNangRequest request)
        {
            var obj = _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.CheckExistsData(request.id_nhomcauhoi,request.id_muctrinang);
            if (obj <= 0)
            {
                return this.BadRequest("Dữ liệu không hợp lệ");
            }
            var result = await _serviceWrapper.CauHoi.NhomCauHoi_MucTriNang.DeleteAsync(obj);
            return this.OK(result);
        }

        public class UploadFileModel
        {
            public IFormFile File { get; set; }
        }
    }
}

