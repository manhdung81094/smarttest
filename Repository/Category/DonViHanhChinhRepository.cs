using Contract.Repository.Base;
using Contract.Repository.Category; 
using Model.Table;
using Repository.Base;

namespace Repository.Category
{
    public class DonViHanhChinhRepository : CRUDRepository<HR_DM_DONVIQUANLY>, IDonViHanhChinhRepository
    {
        public DonViHanhChinhRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id_dv")
        {
        } 
    }
}