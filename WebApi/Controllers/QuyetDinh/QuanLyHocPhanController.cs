using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Contract.Repository.QuyetDinh;
using Contract.Service;
using Microsoft.AspNetCore.Mvc;
using Model.Table;
using WebApi.Filters;

namespace WebApi.Controllers.Category
{
    [ApiController]
    [Route("api/quan-ly-hoc-phan")]
    //[MustLogged]

    public class QuanLyHocPhanController : BaseController
    {
        private IQuanLyHocPhanService _quanLyHocPhanService;
        private IQuanLyHocPhanSubService _quanLyHocPhanSubService;
        public QuanLyHocPhanController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._quanLyHocPhanService = _serviceWrapper.QuyetDinh.QuanLyHocPhan;
            this._quanLyHocPhanSubService = _serviceWrapper.QuyetDinh.QuanLyHocPhanSub;
        }

        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _quanLyHocPhanService.SelectAllAsync();
            return this.OK(list);
        }

        [HttpPost, Route("select-vm")]
        public async Task<ContentResult> SelectVmAsync(SMT_QuyetDinh_QuanLyHocPhan_SelectVm_Request request)
        {
            request.ky_dang_ky = 0;
            var list = await _quanLyHocPhanService.SelectVmAsync(request);
            return this.OK(list);
        }

        [HttpPost]
        public async Task<ContentResult> InsertAsync([FromBody] SMT_QuyetDinh_QuanLyHocPhan_Vm model)
        {
            try
            {
                var quyet_dinh = model.quyet_dinh;
                quyet_dinh.SetInsertInfo(this.GetUserId());
                quyet_dinh.id = await _quanLyHocPhanService.InsertAsync(quyet_dinh);
                if (quyet_dinh.id == 0)
                {
                    return this.BadRequest();
                }
                if (model.quyet_dinh_subs.Any())
                {
                    var tasks = model.quyet_dinh_subs.Select(g =>
                    {
                        g.id_quyet_dinh = quyet_dinh.id;
                        g.SetInsertInfo(this.GetUserId());
                        return _quanLyHocPhanSubService.InsertAsync(g);
                    }).ToList();
                    await Task.WhenAll(tasks);
                }
                return this.OK(model);
            }
            catch (System.Exception e)
            {
                return this.BadRequest(e.Message);
            }
        }
        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromBody] SMT_QuyetDinh_QuanLyHocPhan_Vm model)
        {
            var isUpdated = await _quanLyHocPhanService.UpdateWithSubsAsync(model);  
            return isUpdated.is_success ? this.OK(isUpdated.data) : this.BadRequest(); 
        }
        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _quanLyHocPhanService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _quanLyHocPhanService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }
    }
}

