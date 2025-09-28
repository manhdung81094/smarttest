using Common;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Base;
using Model.Request.Base;
using Model.Respone.DeThi;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.DeThi
{
    public class XemDeThiRepository : CRUDRepository<SMT_XemDeThi>, IXemDeThiRepository
    {
        public XemDeThiRepository(IDbConnectionQuerry dbConnection) : base(dbConnection)
        {
        }

        public Task<IEnumerable<SMT_InDeThi_Response>> SelectDeThiByIdAsync(int id)
        {
            var param = new DynamicParameters();
            param.Add("@id_de_thi", id);
            return _dbConnection.SelectAsync<SMT_InDeThi_Response>("SMT_InDeThi_select_by_id", param);
        }

        public Task<IEnumerable<SMT_XemDeThi>> SelectXemDeThiAsync(SMT_XemDeThi_Request request)
        {
            var param = new DynamicParameters();
            param.Add("@id_de_thi", request.id_de_thi);
            return _dbConnection.SelectAsync<SMT_XemDeThi>("SMT_XuatDeThi", param);
        }
    }
}