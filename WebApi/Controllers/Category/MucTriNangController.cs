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
    [Route("api/muc-tri-nang")]
    //[MustLogged]

    public class MucTriNangController : BaseController
    {
        private IMucTriNangService _mucTriNangService;
        public MucTriNangController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._mucTriNangService = _serviceWrapper.Category.MucTriNang;
        }

        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _mucTriNangService.SelectAllAsync();
            list = list.OrderBy(g => g.order).ToList();
            return this.OK(list);
        }

        [HttpPost]
        public async Task<ContentResult> InsertAsync([FromBody] SMT_MucDo model)
        {
            model.SetInsertInfo(this.GetUserId());
            model.id = await _mucTriNangService.InsertAsync(model);
            return model.id > 0 ? this.OK(model) : this.BadRequest();
        }
        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromBody] SMT_MucDo model)
        {
            var obj = await _mucTriNangService.SelectByIdAsync(model.id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            obj.code = model.code;
            obj.name = model.name;
            obj.note = model.note;
            obj.order = model.order;
            obj.status = model.status;
            obj.SetUpdateInfo(this.GetUserId());
            var isUpdated = await _mucTriNangService.UpdateAsync(obj);
            return isUpdated ? this.OK(obj) : this.BadRequest();
        }
        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _mucTriNangService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _mucTriNangService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }
    }
}

