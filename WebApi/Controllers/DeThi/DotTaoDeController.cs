using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Common;
using Contract.Repository.CauHoi;
using Contract.Repository.DeThi;
using Contract.Repository.QuyetDinh;
using Contract.Service;
using Contract.Service.Category;
using Microsoft.AspNetCore.Mvc;
using Model.Table;
using WebApi.Filters;

namespace WebApi.Controllers.CauHoi
{
    [ApiController]
    [Route("api/dot-tao-de")]
    //[MustLogged]

    public class DotTaoDeController : BaseController
    {
        private IDotTaoDeService _dotTaoDeService;
        public DotTaoDeController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._dotTaoDeService = _serviceWrapper.DeThi.DotTaoDe;
        }

        [HttpPost, Route("select-by-request")]
        public async Task<ContentResult> SelectByRequestAsync(SMT_DotTaoDe_Request request)
        {
            var list = await _dotTaoDeService.SelectByRequestAsync(request);
            return this.OK(list);
        }


        [HttpPost]
        public async Task<ContentResult> InsertAsync([FromBody] SMT_DotTaoDe model)
        {
            model.SetInsertInfo(this.GetUserId());
            //model.id_cautrucde = 1;
            model.id = await _dotTaoDeService.InsertAsync(model);
            return model.id > 0 ? this.OK(model) : this.BadRequest();
        }
        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromBody] SMT_DotTaoDe model)
        {
            var obj = await _dotTaoDeService.SelectByIdAsync(model.id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var tien_to_old = obj.ten_de_tiento;
            var hau_to_old = obj.ten_de_hauto;
            var so_bat_dau_old = obj.ten_de_sobatdau;
            var do_dai_old = obj.ten_de_dodai;

            obj.ten_dottaode = model.ten_dottaode;
            obj.note = model.note;
            obj.ten_de_tiento = model.ten_de_tiento;
            obj.ten_de_hauto = model.ten_de_hauto;
            obj.ten_de_sobatdau = model.ten_de_sobatdau;
            obj.ten_de_dodai = model.ten_de_dodai;
            obj.id_cautrucde = model.id_cautrucde;
            obj.SetUpdateInfo(this.GetUserId());
            var isUpdated = await _dotTaoDeService.UpdateAsync(obj);

            bool prefixChanged = tien_to_old != obj.ten_de_tiento;
            bool suffixChanged = hau_to_old != obj.ten_de_hauto;
            bool numberBeginChanged = so_bat_dau_old != obj.ten_de_sobatdau;
            bool lengthChanged = do_dai_old != obj.ten_de_dodai;
            if ((prefixChanged || suffixChanged || numberBeginChanged || lengthChanged) && isUpdated)
            {
                var de_this = await _serviceWrapper.DeThi.DeThi.SelectByDotTaoDeAsync(obj.id);
                if (de_this.Any())
                {
                    var tasks = de_this.OrderBy(g => g.created_time).Select((g, indexDe) =>
                    {
                        if (!string.IsNullOrEmpty(tien_to_old) && g.name.StartsWith(tien_to_old) && prefixChanged)
                        {
                            g.name = g.name.Substring(tien_to_old.Length);
                        }
                        if (!string.IsNullOrEmpty(hau_to_old) && g.name.EndsWith(hau_to_old) && suffixChanged)
                        {
                            g.name = g.name.Substring(0, g.name.Length - hau_to_old.Length);
                        }
                        string so = (indexDe + obj.ten_de_sobatdau).ToString().PadLeft(obj.ten_de_dodai, '0');
                        g.name = $"{obj.ten_de_tiento}{so}{obj.ten_de_hauto}";
                        g.progress_date = null;
                        g.SetUpdateInfo(this.GetUserId());
                        return _serviceWrapper.DeThi.DeThi.UpdateAsync(g);
                    }).ToList();
                    if (tasks.Any())
                    {
                        await Task.WhenAll(tasks);
                    }
                }
            }


            return isUpdated ? this.OK(obj) : this.BadRequest();
        }

        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _dotTaoDeService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _dotTaoDeService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }

        [HttpPut, Route("delete-multiple")]
        public async Task<ContentResult> DeleteMultipleAsync([FromBody] List<int> ids)
        {
            if (ids.Count() <= 0)
            {
                return this.BadRequest("Chưa chọn bản ghi cần xóa");
            }
            var tasks = ids.Select(g => _dotTaoDeService.DeleteAsync(g)).ToList();
            var result = await Task.WhenAll(tasks);
            return this.OK(result);
        }

        [HttpPut, Route("create-de-thi")]
        public async Task<ContentResult> CreateDeThiAsync([FromBody] int id_dot_tao_de, [FromQuery] string process_id)
        {
            var result = await _dotTaoDeService.CreateDeThiAsync(id_dot_tao_de, process_id);
            return result.is_success ? this.OK(result.data) : this.BadRequest(result.message);
        }
    }
}

