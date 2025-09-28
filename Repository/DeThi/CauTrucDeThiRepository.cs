using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Contract.Repository.Base;
using Contract.Repository.DeThi;
using Dapper;
using Model.Respone.DeThi;
using Model.Table;
using Repository.Base;

namespace Repository.DeThi
{
    public class CauTrucDeThiRepository : CRUDRepository<SMT_CauTrucDe>, ICauTrucDeThiRepository
    {
        public CauTrucDeThiRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_CauTrucDe_Select>> Select()
        {
            var param = new DynamicParameters();
            return _dbConnection.SelectAsync<SMT_CauTrucDe_Select>("SMT_CauTrucDe_select_all", param);
        }

        public Task<IEnumerable<SMT_CauTrucDe_Vm>> SelectAllVmAsync()
        {
            var param = new DynamicParameters();
            return _dbConnection.SelectAsync<SMT_CauTrucDe_Vm>("SMT_CauTrucDeThi_selectVm_all", param);
        }
    }

}
