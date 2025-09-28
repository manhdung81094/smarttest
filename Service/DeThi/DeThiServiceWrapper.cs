using Contract.Repository.DeThi;
using Contract.Service.DeThi;
using Service.Base;

namespace Service.DeThi
{
    public class DeThiServiceWrapper : BaseService, IDeThiServiceWrapper
    {
        private IDotTaoDeService _dotTaoDeService;
        private IDeThiService _deThiDeService;
        private IDeThiSubService _deThiSubService;
        private IDeThiChiTietService _deThiChiTietService;
        private ICauTrucDeThiService _cauTrucDeThiService;
        private ICauTrucDeThanhPhanService _cauTrucDeThanhPhanService;
        private ICauTrucDeThanhPhanSubService _cauTrucDeThanhPhanSubService;
        private IXemDeThiService _xemDeThiService;

        public DeThiServiceWrapper(IServiceProvider serviceProvider) : base(serviceProvider)
        {
        }

        public IDotTaoDeService DotTaoDe => _dotTaoDeService ??= new DotTaoDeService(_serviceProvider);

        public IDeThiService DeThi => _deThiDeService ??= new DeThiService(_serviceProvider);

        public IDeThiChiTietService DeThiChiTiet => _deThiChiTietService ??= new DeThiChiTietService(_serviceProvider);

        public IDeThiSubService DeThiSub => _deThiSubService ??= new DeThiSubService(_serviceProvider);

        public ICauTrucDeThiService CauTrucDeThi => _cauTrucDeThiService ??= new CauTrucDeThiService(_serviceProvider);
        public ICauTrucDeThanhPhanSubService CauTrucDeThanhPhanSub => _cauTrucDeThanhPhanSubService ?? new CauTrucDeThanhPhanSubService(_serviceProvider);

        public ICauTrucDeThanhPhanService CauTrucDeThanhPhan => _cauTrucDeThanhPhanService ?? new CauTrucDeThanhPhanService(_serviceProvider);

        public IXemDeThiService XemDeThi => _xemDeThiService ?? new XemDeThiService(_serviceProvider);
    }
}

