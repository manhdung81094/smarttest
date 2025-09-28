using System.Data;
using Contract.Repository.CauHoi;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Table;
using Service.Base;
using ExcelDataReader;

namespace Service.CauHoi
{
    public class NhomCauHoiMucTriNangService : CRUDService<SMT_NhomCauHoi_MucTriNang>, INhomCauHoiMucTriNangService
    {
        public NhomCauHoiMucTriNangService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang;
        }
        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomAsync(int id_nhomcauhoi)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByNhomAsync(id_nhomcauhoi);
        }

        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomsAsync(List<int> id_nhomcauhois)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByNhomsAsync(id_nhomcauhois);
        }

        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByTypeAnswerAsync(int id_nhomcauhoi, int type_answer)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByTypeAnswerAsync(id_nhomcauhoi, type_answer);
        }

        public Task<bool> UpdateDataDeleted(int id, int id_nhomcauhoi, int id_muctrinang)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang.UpdateDataDeleted(id, id_nhomcauhoi, id_muctrinang);
        }

        public int CheckExistsData(int id_nhomcauhoi, int id_muctrinang)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang.CheckExistsData(id_nhomcauhoi, id_muctrinang);
        }

    }
}