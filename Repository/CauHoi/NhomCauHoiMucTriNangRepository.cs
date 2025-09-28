using Common;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.CauHoi
{
    public class NhomCauHoiMucTriNangRepository : CRUDRepository<SMT_NhomCauHoi_MucTriNang>, INhomCauHoiMucTriNangRepository
    {
        public NhomCauHoiMucTriNangRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomAsync(int id_nhomcauhoi)
        {
            var param = new DynamicParameters();
            param.Add("id_nhomcauhoi", id_nhomcauhoi);
            return _dbConnection.SelectAsync<SMT_NhomCauHoi_MucTriNang_Vm>("SMT_NhomCauHoi_MucTriNang_selectbynhom", param);
        }

        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByNhomsAsync(List<int> id_nhomcauhois)
        {
            var param = new DynamicParameters();
            param.Add("id_nhomcauhois", id_nhomcauhois.ConvertToTableValuedParameter());
            return _dbConnection.SelectAsync<SMT_NhomCauHoi_MucTriNang_Vm>("SMT_NhomCauHoi_MucTriNang_selectbynhoms", param);
        }

        public Task<IEnumerable<SMT_NhomCauHoi_MucTriNang_Vm>> SelectByTypeAnswerAsync(int id_nhomcauhoi, int type_answer)
        {
            var param = new DynamicParameters();
            param.Add("id_nhomcauhoi", id_nhomcauhoi);
            param.Add("type_answer", type_answer);
            return _dbConnection.SelectAsync<SMT_NhomCauHoi_MucTriNang_Vm>("SMT_NhomCauHoi_MucTriNang_selectbytypeanswer", param);
        }

        public Task<bool> UpdateDataDeleted(int id, int id_nhomcauhoi, int id_muctrinang)
        {
            var param = new DynamicParameters();
            param.Add("id", id);
            param.Add("id_nhomcauhoi", id_nhomcauhoi);
            param.Add("id_muctrinang", id_muctrinang);
            return _dbConnection.ExecuteAsync("SMT_NhomCauHoi_MucTriNang_update_data_deleted", param);
        }

        public int CheckExistsData(int id_nhomcauhoi, int id_muctrinang)
        {
            var param = new DynamicParameters();
            param.Add("id_nhomcauhoi", id_nhomcauhoi);
            param.Add("id_muctrinang", id_muctrinang);
            var data = _dbConnection.SelectAsync<SMT_NhomCauHoi_MucTriNang>("SMT_NhomCauHoi_MucTriNang_check_exist", param);
            int id = 0;
            if (data.Result != null)
            {
                id = data.Result.FirstOrDefault()?.id ?? 0;
            }
            return id;
        }
    }
}