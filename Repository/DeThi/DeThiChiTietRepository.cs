using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Base;
using Model.Request.Base;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.DeThi
{
    public class DeThiChiTietRepository : CRUDRepository<SMT_DeThi_ChiTiet>, IDeThiChiTietRepository
    {
        public DeThiChiTietRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {

        }

        public Task<IEnumerable<SMT_DeThi_ChiTiet>> SelectByDeThiAsync(int id_dethi)
        {
            var param = new DynamicParameters();
            param.Add("id_dethi", id_dethi);
            return _dbConnection.SelectAsync<SMT_DeThi_ChiTiet>("SMT_DeThi_ChiTiet_selectby_dethi", param);
        }

        public Task<SMT_DeThi_ChiTiet> SelectByDeThiSubIdAsync(int id_dethi_sub)
        {
            var param = new DynamicParameters();
            param.Add("id_dethi_sub", id_dethi_sub);
            return _dbConnection.SelectFirstOrDefaultAsync<SMT_DeThi_ChiTiet>("SMT_DeThi_ChiTiet_selectby_dethisub", param);
        }
    }
}