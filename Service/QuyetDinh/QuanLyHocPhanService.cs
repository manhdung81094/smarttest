using System.Data.Common;
using Contract.Repository.Category;
using Contract.Repository.QuyetDinh;
using Contract.Service.Category;
using Dapper;
using Model.Base;
using Model.Table;
using Service.Base;

namespace Service.QuyetDinh
{
    public class QuanLyHocPhanService : CRUDService<SMT_QuyetDinh_QuanLyHocPhan>, IQuanLyHocPhanService
    {
        public QuanLyHocPhanService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.QuyetDinh.QuanLyHocPhan;
        }

        public async Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan_Vm>> SelectVmAsync(SMT_QuyetDinh_QuanLyHocPhan_SelectVm_Request request)
        {
            var result = new List<SMT_QuyetDinh_QuanLyHocPhan_Vm>();
            var quan_ly_hoc_phans =await _repositoryWrapper.QuyetDinh.QuanLyHocPhan.SelectAsync(request);
            if (quan_ly_hoc_phans.Any())
            {
                var id_qlhps = quan_ly_hoc_phans.Select(g => g.id).ToList();
                var subs = await _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.SelectByQuyetDinhsAsync(id_qlhps);
                result = quan_ly_hoc_phans.Select(g => new SMT_QuyetDinh_QuanLyHocPhan_Vm
                {
                    quyet_dinh = g,
                    quyet_dinh_subs = subs.Where(p=> p.id_quyet_dinh == g.id).ToList(),
                }).ToList();
            }
            return result;
        }

        public async Task<FunctionResult<SMT_QuyetDinh_QuanLyHocPhan_Vm>> UpdateWithSubsAsync(SMT_QuyetDinh_QuanLyHocPhan_Vm model)
        {
            var result = new SMT_QuyetDinh_QuanLyHocPhan_Vm();
            try
            {
                var user_id = GetCurrentUserId();
                var quyet_dinh = await _repositoryWrapper.QuyetDinh.QuanLyHocPhan.SelectByIdAsync(model.quyet_dinh.id);
                if (quyet_dinh == null)
                    return new ErrorResult<SMT_QuyetDinh_QuanLyHocPhan_Vm>("Dữ liệu không hợp lệ");
                quyet_dinh.hieu_luc_den_ngay = model.quyet_dinh.hieu_luc_den_ngay;
                quyet_dinh.hieu_luc_tu_ngay = model.quyet_dinh.hieu_luc_tu_ngay;
                quyet_dinh.so_quyet_dinh = model.quyet_dinh.so_quyet_dinh;
                quyet_dinh.ten_quyet_dinh = model.quyet_dinh.ten_quyet_dinh;
                quyet_dinh.content = model.quyet_dinh.content;
                quyet_dinh.ngay_quyet_dinh = model.quyet_dinh.ngay_quyet_dinh;
                quyet_dinh.hoc_ky = model.quyet_dinh.hoc_ky;
                quyet_dinh.nam_hoc = model.quyet_dinh.nam_hoc;
                quyet_dinh.ky_dang_ky = model.quyet_dinh.ky_dang_ky;
                quyet_dinh.nguoi_ky = model.quyet_dinh.nguoi_ky;
                quyet_dinh.status = model.quyet_dinh.status; 
                quyet_dinh.SetUpdateInfo(user_id);

                var isUpdateQuyetDinh = await _repositoryWrapper.QuyetDinh.QuanLyHocPhan.UpdateAsync(quyet_dinh);
                if (!isUpdateQuyetDinh)
                {
                    return new ErrorResult<SMT_QuyetDinh_QuanLyHocPhan_Vm>("Lưu thất bại");
                }

                var subs = await _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.SelectByQuyetDinhsAsync(new List<int> { quyet_dinh.id }); 
                var subs_create = model.quyet_dinh_subs.Where(g => g.id == 0).ToList();
                var subs_update = (from a in model.quyet_dinh_subs join b in subs on a.id equals b.id select new {db =b ,request = a}).Distinct().ToList();
                var subs_delete = subs.Where(g => !model.quyet_dinh_subs.Any(p => p.id == g.id)).Distinct().ToList();

                var task_creates = subs_create.Select(g =>
                {
                    g.SetInsertInfo(user_id);
                    return _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.InsertAsync(g);
                }).ToList();
                var task_updates = subs_update.Select(g =>
                {
                    g.db.id_cb = g.request.id_cb;
                    g.db.id_mon = g.request.id_mon; 
                    g.db.SetUpdateInfo(user_id);
                    return _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.UpdateAsync(g.db);
                }).ToList();
                var task_deletes = subs_delete.Select(g => _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.DeleteAsync(g.id, user_id)).ToList();
                var allTasks = new List<Task>();
                allTasks.AddRange(task_creates);
                allTasks.AddRange(task_updates);
                allTasks.AddRange(task_deletes);
                await Task.WhenAll(
                    allTasks
                );
                subs = await _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.SelectByQuyetDinhsAsync(new List<int> { model.quyet_dinh.id });
                result = new SMT_QuyetDinh_QuanLyHocPhan_Vm
                {
                    quyet_dinh = quyet_dinh,
                    quyet_dinh_subs = subs.ToList(),
                };
            }
            catch (System.Exception ex)
            {
                return new ErrorResult<SMT_QuyetDinh_QuanLyHocPhan_Vm>("Lưu thất bại");
            }

            return new SuccessResult<SMT_QuyetDinh_QuanLyHocPhan_Vm>(result);
        }
    }
}