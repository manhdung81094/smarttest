using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Base;
using Model.Request.Base;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.DeThi
{
    public class DotTaoDeRepository : CRUDRepository<SMT_DotTaoDe>, IDotTaoDeRepository
    {
        public DotTaoDeRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_DotTaoDe>> SelectByRequestAsync(SMT_DotTaoDe_Request request)
        {
            var param = new DynamicParameters(request);
            return _dbConnection.SelectAsync<SMT_DotTaoDe>("SMT_DotTaoDe_selectbyrequest",param);
        }
    }
}