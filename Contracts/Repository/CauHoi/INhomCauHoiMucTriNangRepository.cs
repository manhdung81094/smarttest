using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface INhomCauHoiMucTriNangRepository : ICRUDRepository<SMT_NhomCauHoi_MucTriNang>
    {
        Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomAsync(int id_nhomcauhoi);
        Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomsAsync(List<int> id_nhomcauhois);
        Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByTypeAnswerAsync(int id_nhomcauhoi, int type_answer);
        Task<bool> UpdateDataDeleted(int id, int id_nhomcauhoi, int id_muctrinang);
        int CheckExistsData(int id_nhomcauhoi, int id_muctrinang);
    }
}