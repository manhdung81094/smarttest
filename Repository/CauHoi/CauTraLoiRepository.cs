using Common;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Dapper;
using Model.Table;
using Repository.Base;

namespace Contract.Repository.CauHoi
{
    public class CauTraLoiRepository : CRUDRepository<SMT_Answer>, ICauTraLoiRepository
    { 
        public CauTraLoiRepository(IDbConnectionQuerry dbConnection) : base(dbConnection, "id")
        {
        }

        public Task<IEnumerable<SMT_Answer>> SelectByQuestionIdsAsync(List<int> id_questions)
        {
            var param = new DynamicParameters();
            param.Add("@id_questions", id_questions.ConvertToTableValuedParameter());   
            return _dbConnection.SelectAsync<SMT_Answer>("SMT_Answer_SelectByIdQuestions", param); 
        }
    }
}