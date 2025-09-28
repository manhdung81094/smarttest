using Contract.Repository.Base;
using Model.Table;

namespace Contract.Repository.Category
{
    public interface IToChucThiRepository
    { 
        Task<IEnumerable<ThongTinToChucThi>> SelectAsync(ThongTinToChucThiRequest request);
    }
}