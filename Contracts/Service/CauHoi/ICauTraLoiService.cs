using Contract.Repository.Base;
using Contract.Service.Base;
using Model.Table;

namespace Contract.Repository.CauHoi
{
    public interface ICauTraLoiService : ICRUDService<SMT_Answer>
    {
        public List<SMT_Answer> ShuffleWithFixed(List<SMT_Answer> answers);
    }
}