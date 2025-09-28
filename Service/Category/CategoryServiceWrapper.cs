using Contract.Service.Category;
//using Contracts.Service.Category;
using Model.Table;
using Service.Base;

namespace Service.Category
{
    public class CategoryServiceWrapper : BaseService, ICategoryServiceWrapper
    {
        private IHocKyDangKyService _hocKyDangKyService;  
        private IMucTriNangService _mucTriNangService;  
        private IMonHocService _monHocNangService;  
        private IKhoaService _khoaService;  
        private IBoMonService _boMonService;  
        private IDonViHanhChinhService _donViHanhChinhService;  
        private IGiaoVienService _giaoVienService;  
        private IChuDeService _chuDeService;  
        private IToChucThiService _toChucThiService;  
      
        public CategoryServiceWrapper(IServiceProvider serviceProvider) : base(serviceProvider)
        {
        }

        public IHocKyDangKyService HocKyDangKy => _hocKyDangKyService ??= new HocKyDangKyService(_serviceProvider);
        public IMucTriNangService MucTriNang => _mucTriNangService ??= new MucTriNangService(_serviceProvider);

        public IMonHocService MonHoc => _monHocNangService ??= new MonHocService(_serviceProvider);

        public IBoMonService BoMon => _boMonService ??= new BoMonService(_serviceProvider);

        public IKhoaService Khoa => _khoaService ??= new KhoaService(_serviceProvider);

        public IDonViHanhChinhService DonViHanhChinh => _donViHanhChinhService ??= new DonViHanhChinhService(_serviceProvider);

        public IGiaoVienService GiaoVien => _giaoVienService ??= new GiaoVienService(_serviceProvider);

        public IChuDeService ChuDe => _chuDeService ??= new ChuDeService(_serviceProvider);

        public IToChucThiService ToChucThi =>
            _toChucThiService ??= new ToChucthiService(_serviceProvider, _repositoryWrapper);
    }
}

