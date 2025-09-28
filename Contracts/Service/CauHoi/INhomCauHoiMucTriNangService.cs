using Contract.Repository.Base;
using Contract.Service.Base;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface INhomCauHoiMucTriNangService : ICRUDService<SMT_NhomCauHoi_MucTriNang>
    {
        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomAsync(int id_nhomcauhoi);
        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomsAsync(List<int> id_nhomcauhois);

        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByTypeAnswerAsync(int id_nhomcauhoi, int type_answer);
        public int CheckExistsData(int id_nhomcauhoi, int id_muctrinang);
        public Task<bool> UpdateDataDeleted(int id, int id_nhomcauhoi, int id_muctrinang);
    }
}