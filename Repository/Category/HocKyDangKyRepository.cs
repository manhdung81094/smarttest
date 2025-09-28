using Contract.Repository.Base;
using Contract.Repository.Category;
using Model.Table;
using Repository.Base;

namespace Repository.Category
{
    public class HocKyDangKyRepository : CRUDRepository<PLAN_HocKyDangKy>, IHocKyDangKyRepository
    {
        public HocKyDangKyRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "ky_dang_ky")
        {
        } 
    }
}