using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Contract.Repository.Base;
using Model.Respone.DeThi;
using Model.Table;

namespace Contract.Repository.DeThi
{
    public interface ICauTrucDeThiRepository : ICRUDRepository<SMT_CauTrucDe>
    {
         
        Task<IEnumerable<SMT_CauTrucDe_Vm>> SelectAllVmAsync();
        Task<IEnumerable<SMT_CauTrucDe_Select>> Select();
    }
}
