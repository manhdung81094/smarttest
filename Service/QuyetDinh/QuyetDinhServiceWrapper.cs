using Contract.Repository.Category;
using Contract.Repository.QuyetDinh;
using Service.Base;
using Service.Category;

namespace Service.QuyetDinh
{
    public class QuyetDinhServiceWrapper : BaseService, IQuyetDinhServiceWrapper
    {
        private IQuanLyHocPhanService _quanLyHocPhanService;   
        private IQuanLyHocPhanSubService _quanLyHocPhanSubService;   
      
        public QuyetDinhServiceWrapper(IServiceProvider serviceProvider) : base(serviceProvider)
        {
        }

        public IQuanLyHocPhanService QuanLyHocPhan => _quanLyHocPhanService ??= new QuanLyHocPhanService(_serviceProvider);

        public IQuanLyHocPhanSubService QuanLyHocPhanSub =>_quanLyHocPhanSubService ??= new QuanLyHocPhanSubService(_serviceProvider);
    }
}

