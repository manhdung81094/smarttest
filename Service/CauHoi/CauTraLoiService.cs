using Contract.Repository.Category;
using Contract.Repository.CauHoi;
using Contract.Repository.QuyetDinh;
using Contract.Service.Category;
using Model.Table;
using Service.Base;

namespace Service.CauHoi
{
    public class CauTraLoiService : CRUDService<SMT_Answer>, ICauTraLoiService
    {
        public CauTraLoiService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.CauHoi.CauTraLoi;
        }
  
        public List<SMT_Answer> ShuffleWithFixed(List<SMT_Answer> answers)
        {
            // 1. Tách các đáp án cố định
            var fixedAnswers = answers
                .Where(a => a.is_fixed)
                .ToDictionary(a => a.display_index, a => a);

            // 2. Trộn các đáp án không cố định
            var shuffleAnswers = answers
                .Where(a => !a.is_fixed)
                .OrderBy(_ => Guid.NewGuid())
                .ToList();

            // 3. Gộp lại theo đúng thứ tự display_index
            var totalCount = answers.Count;
             
            var merged = new List<SMT_Answer>();
            int shuffleIndex = 0;

            for (int i = 0; i < totalCount; i++)
            {
                if (fixedAnswers.TryGetValue(i + 1, out var fixedAnswer))
                {
                    fixedAnswer.display_index = i + 1;
                    merged.Add(fixedAnswer);
                }
                else
                {
                    var shuffled = shuffleAnswers[shuffleIndex++];
                    shuffled.display_index = i + 1;
                    merged.Add(shuffled);
                }
            }

            return merged;
        }
    }
}