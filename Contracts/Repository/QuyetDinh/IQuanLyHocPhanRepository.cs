using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.QuyetDinh
{
    public interface IQuanLyHocPhanRepository : ICRUDRepository<SMT_QuyetDinh_QuanLyHocPhan>
    {
        Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan>> SelectAsync(SMT_QuyetDinh_QuanLyHocPhan_SelectVm_Request request);
    }
}