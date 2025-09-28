using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.CauHoi
{
    public class NhomCauHoiRepository : CRUDRepository<SMT_NhomCauHoi>, INhomCauHoiRepository
    {
        public NhomCauHoiRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_NhomCauHoi_Vm>> SelectAllVmAsync()
        {
            var param = new DynamicParameters();
            return _dbConnection.SelectAsync<SMT_NhomCauHoi_Vm>("SMT_NhomCauHoi_selectVm_all", param);
        }

        public Task<SMT_NhomCauHoi_Vm> SelectVmByIdAsync(int id)
        {
            var param = new DynamicParameters();
            param.Add("@id", id);
            return _dbConnection.SelectFirstOrDefaultAsync<SMT_NhomCauHoi_Vm>("SMT_NhomCauHoi_selectVm_byid", param);
        }

        public Task<int> CheckDuplicate(int id_mon, string code, int id)
        {
            var param = new DynamicParameters();
            param.Add("@id_mon", id_mon);
            param.Add("@code", code.Trim());
            param.Add("@id", id);
            param.Add("@count", null, System.Data.DbType.Int64, System.Data.ParameterDirection.ReturnValue);
            return _dbConnection.ExcuteScalarAsync("SMT_NhomCauHoi_checkDuplicate", param,"count");
        }
        public Task<SMT_NhomCauHoi> SelectIdNhomCauHoi(int id)
        {
            var param = new DynamicParameters();
            param.Add("@id", id);
            // Fix: Correct the type being returned to match the method signature
            return _dbConnection.SelectFirstOrDefaultAsync<SMT_NhomCauHoi>("SMT_NhomCauHoi_select_idnhomcauhoi", param);
        }
    }
}