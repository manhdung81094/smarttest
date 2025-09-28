using Common;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.QuyetDinh
{
    public class QuanLyHocPhanSubRepository : CRUDRepository<SMT_QuyetDinh_QuanLyHocPhan_Sub>, IQuanLyHocPhanSubRepository
    {
        public QuanLyHocPhanSubRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan_Sub>> SelectByQuyetDinhsAsync(List<int> id_quyet_dinhs)
        {
            var param = new DynamicParameters();
            param.Add("@id_quyet_dinhs", id_quyet_dinhs.ConvertToTableValuedParameter());
            return _dbConnection.SelectAsync<SMT_QuyetDinh_QuanLyHocPhan_Sub>("SMT_QuyetDinh_QuanLyHocPhan_SelectByIdQuyetDinh", param);
        } 
    }
}