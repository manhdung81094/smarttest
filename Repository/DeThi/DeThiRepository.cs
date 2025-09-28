using Common;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Base;
using Model.Request.Base;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.DeThi
{
    public class DeThiRepository : CRUDRepository<SMT_DeThi>, IDeThiRepository
    {
        public DeThiRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<int> ChangeQuestionAsync(List<DeThiChangeQuestionRequest> request, string user_id)
        {
            var param = new DynamicParameters();
            param.Add("request", request.ConvertToTableValuedParameter("t_DeThiChangeQuestion"));
            param.Add("@user_id", user_id);
            param.Add("@count", null, System.Data.DbType.Int64, System.Data.ParameterDirection.ReturnValue);
            return _dbConnection.ExcuteScalarAsync("SMT_DeThi_changequestion", param, "count");
        }

        public Task<bool> ProgressAsync(DeThiProgressRequest request)
        {
            var param = new DynamicParameters();
            param.Add("content", request.content);
            param.Add("status", request.status);
            param.Add("progress_by", request.progress_by);
            param.Add("id_dethis", request.id_dethis.ConvertToTableValuedParameter());
            return _dbConnection.ExecuteAsync("SMT_DeThi_progress", param);
        }

        public Task<IEnumerable<SMT_DeThi>> SelectByDotTaoDeAsync(int id_dottaode)
        {
             var param = new DynamicParameters();
            param.Add("id_dottaode", id_dottaode);
            return _dbConnection.SelectAsync<SMT_DeThi>("SMT_DeThi_selectby_dottaode", param);
        }

        public Task<IEnumerable<SMT_DeThi_Vm>> SelectByRequestAsync(SMT_DeThi_Request request)
        {
            var param = new DynamicParameters(request);
            return _dbConnection.SelectAsync<SMT_DeThi_Vm>("SMT_DeThi_select", param);
        }
        public Task<SMT_DeThi_Vm> SelectVmByIdAsync(int id_de_thi)
        {
            var param = new DynamicParameters();
            param.Add("id_de_thi", id_de_thi);
            return _dbConnection.SelectFirstOrDefaultAsync<SMT_DeThi_Vm>("SMT_DeThi_selectvm_byid", param);
        }
    }
}