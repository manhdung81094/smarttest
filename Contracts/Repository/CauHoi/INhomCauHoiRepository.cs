using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface INhomCauHoiRepository : ICRUDRepository<SMT_NhomCauHoi>
    {
        Task<IEnumerable<SMT_NhomCauHoi_Vm>> SelectAllVmAsync();
        Task<SMT_NhomCauHoi_Vm> SelectVmByIdAsync(int id); 
        Task<int> CheckDuplicate (int id_mon, string code, int id);
        Task<SMT_NhomCauHoi> SelectIdNhomCauHoi(int id);
    }
}