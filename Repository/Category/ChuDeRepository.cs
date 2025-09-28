using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Repository.Category
{
    public class ChuDeRepository : CRUDRepository<SMT_ChuDe>, IChuDeRepository
    {
        public ChuDeRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_ChuDe_Vm>> SelectVmAsync(int id_nhomcauhoi)
        {
            var param = new DynamicParameters();
            param.Add("@id_nhomcauhoi", id_nhomcauhoi, System.Data.DbType.Int32);
            return _dbConnection.SelectAsync<SMT_ChuDe_Vm>("SMT_ChuDe_SelectVm", param);
        }
    }
}