using Contract.Repository.Base;
using Contract.Repository.DeThi;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Repository.DeThi
{
    public class CauTrucDeThanhPhanRepository : CRUDRepository<SMT_CauTrucDe_ThanhPhan>, ICauTrucDeThanhPhanRepository
    {
        public CauTrucDeThanhPhanRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<bool> DeleteByIdCauTrucDe(int id)
        {
            var param = new DynamicParameters();
            param.Add("id_cautrucde", id);
            return _dbConnection.ExecuteAsync("SMT_CauTrucDe_ThanhPhan_delete_by_id_cautrucde", param);
        }

        public async Task<IEnumerable<SMT_CauTrucDe_ThanhPhan>> SelectByIdCauTrucDe(int id)
        {
            var param = new DynamicParameters();
            param.Add("id_cautrucde", id);

            return await _dbConnection.SelectAsync<SMT_CauTrucDe_ThanhPhan>("SMT_CauTrucDe_ThanhPhan_select_by_id_cautrucde", param);
        }

    }
}
