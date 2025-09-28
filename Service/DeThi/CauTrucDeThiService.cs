using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Contract.Service.DeThi;
using Model.Respone.DeThi;
using Model.Table;
using Service.Base;

namespace Service.DeThi
{
    public class CauTrucDeThiService : CRUDService<SMT_CauTrucDe>, ICauTrucDeThiService
    {
        public CauTrucDeThiService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.DeThi.CauTrucDeThi;
        }

        public Task<IEnumerable<SMT_CauTrucDe_Select>> Select()
        {
            return _repositoryWrapper.DeThi.CauTrucDeThi.Select();
        }

        Task<IEnumerable<SMT_CauTrucDe_Vm>> ICauTrucDeThiService.SelectAllVmAsync()
        {
            return _repositoryWrapper.DeThi.CauTrucDeThi.SelectAllVmAsync();
        }
    }
}
