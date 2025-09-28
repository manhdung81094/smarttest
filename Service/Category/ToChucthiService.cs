using Contract.Repository;
using Contract.Repository.Category;
using Contract.Service;
using Contract.Service.Category; 
using Model.Table;
using Service.Base;

namespace Service.Category
{
    public class ToChucthiService : IToChucThiService
    {
        protected IRepositoryWrapper _repositoryWrapper;
        public ToChucthiService(IServiceProvider serviceProvider, IRepositoryWrapper repositoryWrapper)
        {
            _repositoryWrapper = repositoryWrapper;
        }

        public Task<IEnumerable<ThongTinToChucThi>> SelectAsync(ThongTinToChucThiRequest request)
        {
            return _repositoryWrapper.Category.ToChucThi.SelectAsync(request);
        }
    }
}