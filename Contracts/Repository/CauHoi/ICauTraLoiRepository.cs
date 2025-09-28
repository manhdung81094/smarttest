using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface ICauTraLoiRepository : ICRUDRepository<SMT_Answer>
    { 
        Task<IEnumerable<SMT_Answer>> SelectByQuestionIdsAsync(List<int> id_questions);
    }
}