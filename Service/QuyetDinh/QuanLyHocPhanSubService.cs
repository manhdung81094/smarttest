using Contract.Repository.Category;
using Contract.Repository.QuyetDinh;
using Contract.Service.Category;
using Model.Table;
using Service.Base;

namespace Service.QuyetDinh
{
    public class QuanLyHocPhanSubService : CRUDService<SMT_QuyetDinh_QuanLyHocPhan_Sub>, IQuanLyHocPhanSubService
    {
        public QuanLyHocPhanSubService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub;
        }

        public Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan_Sub>> SelectByQuyetDinhsAsync(List<int> id_quyet_dinhs)
        {
            return _repositoryWrapper.QuyetDinh.QuanLyHocPhanSub.SelectByQuyetDinhsAsync(id_quyet_dinhs);
        }
    }
}