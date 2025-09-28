using Contract.Repository.Base;
using Contract.Repository.Category; 
using Model.Table;
using Repository.Base;

namespace Repository.Category
{
    public class MucTriNangRepository : CRUDRepository<SMT_MucDo>, IMucTriNangRepository
    {
        public MucTriNangRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        } 
    }
}