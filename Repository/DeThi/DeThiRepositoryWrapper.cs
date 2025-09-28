using Contract.Repository.Base;
using Contract.Repository.DeThi;
using Contract.Repository.CauHoi;
using Contract.Repository.QuyetDinh;
using Contract.Service.Category;
using Repository.Base;
using Repository.DeThi;

namespace Contract.Repository.DeThi
{
    public class DeThiRepositoryWrapper : BaseRepository, IDeThiRepositoryWrapper
    {
        private DotTaoDeRepository _dotTaoDeRepository;
        private DeThiRepository _deThiRepository;
        private DeThiSubRepository _deThiSubRepository;
        private DeThiChiTietRepository _deThiChiTietRepository;
        private ICauTrucDeThiRepository _cauTrucDeThiRepository;
        private ICauTrucDeThanhPhanRepository _cauTrucDeThanhPhanRepository;
        private ICauTrucDeThanhPhanSubRepository _cauTrucDeThanhPhanSubRepository;
        private IXemDeThiRepository _xemDeThiRepository;
        public DeThiRepositoryWrapper(IDbConnectionQuerry dbConnection) : base(dbConnection)
        {
        }


        public IDotTaoDeRepository DotTaoDe => _dotTaoDeRepository ??= new DotTaoDeRepository(_dbConnection);

        public IDeThiRepository DeThi => _deThiRepository ??= new DeThiRepository(_dbConnection);

        public IDeThiSubRepository DeThiSub => _deThiSubRepository ??= new DeThiSubRepository(_dbConnection);
        public IDeThiChiTietRepository DeThiChiTiet => _deThiChiTietRepository ??= new DeThiChiTietRepository(_dbConnection);
        public ICauTrucDeThiRepository CauTrucDeThi => _cauTrucDeThiRepository ??= new CauTrucDeThiRepository(_dbConnection);

        public ICauTrucDeThanhPhanSubRepository CauTrucDeThanhPhanSub => _cauTrucDeThanhPhanSubRepository ??= new CauTrucDeThanhPhanSubRepository(_dbConnection);

        public ICauTrucDeThanhPhanRepository CauTrucDeThanhPhan => _cauTrucDeThanhPhanRepository ??= new CauTrucDeThanhPhanRepository(_dbConnection);
        public IXemDeThiRepository XemDeThi => _xemDeThiRepository ??= new XemDeThiRepository(_dbConnection);
    }
}