using Contract.Repository;
using Contract.Repository.Base;
using Contract.Repository.Category;
using Contract.Repository.CauHoi;
using Contract.Repository.Core;
using Contract.Repository.DeThi;
using Contract.Repository.QuyetDinh;
using Repository.Base;
using Repository.Category;
using Repository.Core;

namespace Repository
{
    public class RepositoryWrapper : BaseRepository, IRepositoryWrapper
    {
        private ICoreRepositoryWrapper _coreRepositoryWrapper;
        private ICategoryRepositoryWrapper _categoryRepositoryWrapper;
        private IQuyetDinhRepositoryWrapper _quyetDinhRepositoryWrapper;
        private ICauHoiRepositoryWrapper _cauHoiRepositoryWrapper;
        private IDeThiRepositoryWrapper _deThiRepositoryWrapper;
        public RepositoryWrapper(IDbConnectionQuerry dbConnection) : base(dbConnection)
        {
        }

        public ICoreRepositoryWrapper Core => _coreRepositoryWrapper ??= new CoreRepositoryWrapper(_dbConnection);
        public ICategoryRepositoryWrapper Category => _categoryRepositoryWrapper ??= new CategoryRepositoryWrapper(_dbConnection);
        public IQuyetDinhRepositoryWrapper QuyetDinh => _quyetDinhRepositoryWrapper ??= new QuyetDinhRepositoryWrapper(_dbConnection);

        public ICauHoiRepositoryWrapper CauHoi => _cauHoiRepositoryWrapper ??= new CauHoiRepositoryWrapper(_dbConnection);

        public IDeThiRepositoryWrapper DeThi => _deThiRepositoryWrapper ??= new DeThiRepositoryWrapper(_dbConnection);
    }
}

