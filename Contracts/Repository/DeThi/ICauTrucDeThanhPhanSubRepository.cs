using Contract.Repository.Base;
using Model.Table;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Contract.Repository.DeThi
{
    public interface ICauTrucDeThanhPhanSubRepository : ICRUDRepository<SMT_CauTrucDe_ThanhPhan_Sub>
    {
        Task<IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub_Vm>> SelectVmByCauTrucDeAsync(int id_cautrucde);
        Task<IEnumerable<SMT_CauTrucDe_ThanhPhan_Sub>> SelectByIdCauTrucDeThanhPhan(int id);
        Task<bool> DeleteByIdCauTrucDeThanhPhan(int id);
    }
}
