using Contract.Service.Base; 
using Model.Table;

namespace Contract.Service.Category
{
    public interface IToChucThiService 
    {
        Task<IEnumerable<ThongTinToChucThi>> SelectAsync(ThongTinToChucThiRequest request);
    }
}