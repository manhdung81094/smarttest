using Contract.Repository.Base;
using Contract.Repository.DeThi;
using Dapper;
using Model.Table;
using Repository.Base;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Repository.DeThi
{
    public class CauTrucDeThanhPhanSubRepository : CRUDRepository<SMT_CauTrucDe_ThanhPhan_Sub>, ICauTrucDeThanhPhanSubRepository
    {
        public CauTrucDeThanhPhanSubRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<bool> DeleteByIdCauTrucDeThanhPhan(int id)
        {
            var param = new DynamicParameters();
            param.Add($"@id_cautrucde_thanhphan", id);
            return _dbConnection.ExecuteAsync("SMT_CauTrucDe_ThanhPhan_Sub_delete_by_id_cautrucdethanhphan", param);
        }

        public Task<IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub>> SelectByIdCauTrucDeThanhPhan(int id)
        {
            var param = new DynamicParameters();
            param.Add("@id_cautrucde_thanhphan", id);
            return _dbConnection.SelectAsync<SMT_CauTrucDe_ThanhPhan_Sub>("SMT_CauTrucDe_ThanhPhan_Sub_select_by_id_cautrucdethanhphan", param);
        }

        public Task<IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub_Vm>> SelectVmByCauTrucDeAsync(int id_cautrucde)
        {
            var param = new DynamicParameters();
            param.Add("@id_cautrucde", id_cautrucde);
            return _dbConnection.SelectAsync<SMT_CauTrucDe_ThanhPhan_Sub_Vm>("SMT_CauTrucDe_ThanhPhan_Sub_selectVm", param);
        }

    }
}
