using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.QuyetDinh
{
    public class QuanLyHocPhanRepository : CRUDRepository<SMT_QuyetDinh_QuanLyHocPhan>, IQuanLyHocPhanRepository
    { 
        public QuanLyHocPhanRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan>> SelectAsync(SMT_QuyetDinh_QuanLyHocPhan_SelectVm_Request request)
        {
            var param = new DynamicParameters();
            param.Add("@hoc_ky", request.hoc_ky);
            param.Add("@nam_hoc", request.nam_hoc);
            param.Add("@ky_dang_ky", request.ky_dang_ky);
            return _dbConnection.SelectAsync<SMT_QuyetDinh_QuanLyHocPhan>("SMT_QuyetDinh_QuanLyHocPhan_select", param);
        }
    }
}