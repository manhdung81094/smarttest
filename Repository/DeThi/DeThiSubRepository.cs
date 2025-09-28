using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Base;
using Model.Request.Base;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.DeThi
{
    public class DeThiSubRepository : CRUDRepository<SMT_DeThi_Sub>, IDeThiSubRepository
    {
        public DeThiSubRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_DeThi_Sub>> SelectByDeThiAsync(int id_dethi)
        {
            var param = new DynamicParameters();
            param.Add("id_dethi", id_dethi);
            return _dbConnection.SelectAsync<SMT_DeThi_Sub>("SMT_DeThi_Sub_selectby_dethi", param);
        }

        public Task<IEnumerable<SMT_DeThi_Sub>> SelectHoanViByIdGocAsync(int id_dethi_sub)
        {
            var param = new DynamicParameters();
            param.Add("id_dethi_sub", id_dethi_sub);
            return _dbConnection.SelectAsync<SMT_DeThi_Sub>("SMT_DeThi_Sub_selecthoanvi", param);
        }
    }
}