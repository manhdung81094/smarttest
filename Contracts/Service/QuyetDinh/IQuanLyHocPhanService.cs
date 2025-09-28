using Contract.Repository.Base;
using Contract.Service.Base;
using Model.Base;
using Model.Table;

namespace Contract.Repository.QuyetDinh
{
    public interface IQuanLyHocPhanService : ICRUDService<SMT_QuyetDinh_QuanLyHocPhan>
    {
        Task<FunctionResult<SMT_QuyetDinh_QuanLyHocPhan_Vm>> UpdateWithSubsAsync(SMT_QuyetDinh_QuanLyHocPhan_Vm model);
        Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan_Vm>> SelectVmAsync(SMT_QuyetDinh_QuanLyHocPhan_SelectVm_Request request);
    }
}