using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.QuyetDinh
{
    public interface IQuanLyHocPhanSubRepository : ICRUDRepository<SMT_QuyetDinh_QuanLyHocPhan_Sub>
    {
        Task<IEnumerable<SMT_QuyetDinh_QuanLyHocPhan_Sub>> SelectByQuyetDinhsAsync(List<int> id_quyet_dinhs); 
    }
}