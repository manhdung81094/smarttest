using Contract.Repository.Category;
using Contract.Repository.Base;
using Repository.Base;
//using Contracts.Repository.Category;

namespace Repository.Category
{
    public class CategoryRepositoryWrapper : BaseRepository, ICategoryRepositoryWrapper
    {
        private IHocKyDangKyRepository _hocKyDangKyRepository; 
        private IMucTriNangRepository _mucTriNangRepository; 
        private IMonHocRepository _monHocRepository; 
        private IKhoaRepository _khoaRepository; 
        private IBoMonRepository _boMonRepository; 
        private IDonViHanhChinhRepository _donViHanhChinhRepository; 
        private IGiaoVienRepository _giaoVienRepository; 
        private IChuDeRepository _chuDeRepository; 
        private IToChucThiRepository _toChucThiRepository; 

        public CategoryRepositoryWrapper(IDbConnectionQuerry dbConnection) : base(dbConnection)
        {
        } 
        public IHocKyDangKyRepository HocKyDangKy => _hocKyDangKyRepository ??= new HocKyDangKyRepository(_dbConnection);
        public IMucTriNangRepository MucTriNang => _mucTriNangRepository ??= new MucTriNangRepository(_dbConnection); 
        public IMonHocRepository Monhoc =>_monHocRepository ??= new MonHocRepository(_dbConnection);

        public IBoMonRepository BoMon => _boMonRepository ??= new BoMonRepository(_dbConnection);

        public IKhoaRepository Khoa => _khoaRepository ??= new KhoaRepository(_dbConnection);

        public IDonViHanhChinhRepository DonViHanhChinh => _donViHanhChinhRepository ??= new DonViHanhChinhRepository(_dbConnection);

        public IGiaoVienRepository GiaoVien => _giaoVienRepository ??= new GiaoVienRepository(_dbConnection);

        public IChuDeRepository ChuDe => _chuDeRepository ??= new ChuDeRepository(_dbConnection);
        public IToChucThiRepository ToChucThi => _toChucThiRepository ??= new ToChucThiRepository(_dbConnection);
    }
}

