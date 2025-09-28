using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Repository.Category
{
    public class ToChucThiRepository : IToChucThiRepository
    {
        private IDbConnectionQuerry _dbConnection;
        public ToChucThiRepository(IDbConnectionQuerry dbConnection)
        {
            _dbConnection = dbConnection;
        }

        public Task<IEnumerable<ThongTinToChucThi>> SelectAsync(ThongTinToChucThiRequest request)
        {
            var param = new DynamicParameters(request); 
            return _dbConnection.SelectAsync<ThongTinToChucThi>("SMT_ThongTinToChucThi_select", param);
        }
    }
}