using Amazon.Runtime.Internal;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Base;
using Model.Request.Base;
using Model.Request.CauHoi;
using Model.Respone.CauHoi;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.CauHoi
{
    public class CauHoiRepository : CRUDRepository<SMT_Question>, ICauHoiRepository
    {
        public CauHoiRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public async Task<bool> QuestionCheckExistCode(string code)
        {
            var param = new DynamicParameters();
            param.Add("@code", code);
            var result = await _dbConnection.SelectAsync<SMT_Question>("SMT_Question_CheckExistCode", param);
            if (result == null || !result.Any())
            {
                return false; // No question with the given code exists
            }
            return true;
        }

        public async Task<List<SMT_Question>> SelectAllQuestionAsync(CauHoiSelectRequest request)
        {
            var param = new DynamicParameters();
            param.Add("@id_muc_tri_nang", request.id_muc_tri_nang);
            param.Add("@id_nhomcauhoi", request.id_nhomcauhoi);
            param.Add("@id_chude", request.id_chude);
            param.Add("@id_mon", request.id_mon);
            var list = await _dbConnection.SelectAsync<SMT_Question>("SMT_Question_duplicate_select", param);
            return list.ToList();
        }

        public Task<IEnumerable<SMT_Question>> SelectByDeThiAsync(int id_dethi)
        {
            var param = new DynamicParameters();
            param.Add("@id_dethi", id_dethi);
            return _dbConnection.SelectAsync<SMT_Question>("SMT_Question_selectby_dethi", param);
        }

        public async Task<PagingResult<List<SMT_Question>>> SelectPagingAsync(CauHoiSelectRequest request)
        {
            var param = new DynamicParameters();
            param.Add("@id_muc_tri_nang", request.id_muc_tri_nang);
            param.Add("@id_nhomcauhoi", request.id_nhomcauhoi);
            param.Add("@id_chude", request.id_chude);
            param.Add("@id_mon", request.id_mon);
            param.Add("@page_index", request.page_index);
            param.Add("@page_size", request.page_size);
            param.Add("@search_key", request.search_key);
            param.Add("@total_count", 0, System.Data.DbType.Int32, System.Data.ParameterDirection.Output);

            var list = await _dbConnection.SelectAsync<SMT_Question>("SMT_Question_Paging", param);
            var total_count = param.Get<int>("total_count");
            var page_size = Convert.ToInt32(request?.page_size ?? 0);
            return new PagingResult<List<SMT_Question>>
            {
                page_size = page_size,
                page_number = Convert.ToInt32(request?.page_index ?? 0),
                total_count = total_count,
                page_count = Convert.ToInt32(Math.Ceiling((decimal)total_count / page_size)),
                data = list.ToList(),
            };
        }

        public async Task<SMT_Title> SelectTitleAsync(CauHoiExportRequest request)
        {
            var param = new DynamicParameters();
            param.Add("@id_chude", request.id_chude);
            param.Add("@id_muc_tri_nang", request.id_muc_tri_nang);
            param.Add("@id_nhomcauhoi", request.id_nhomcauhoi);
            param.Add("@id_mon", request.id_mon);

            var result = await _dbConnection.SelectAsync<SMT_Title>("SMT_Title_select", param);
            return result.FirstOrDefault();
        }

        Task<IEnumerable<SMT_Question>> ICauHoiRepository.SelectByCauTrucAsync(CauHoiTheoCauTrucRequest request)
        {
            var param = new DynamicParameters(request);
            return _dbConnection.SelectAsync<SMT_Question>("SMT_Question_selectby_chude_mucdo_type", param);
        }
    }
}