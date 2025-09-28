using Contract.Repository.Category;
using Contract.Repository.CauHoi;
using Contract.Repository.QuyetDinh;
using Service.Base;
using Service.Category;

namespace Service.CauHoi
{
    public class CauHoiServiceWrapper : BaseService, ICauHoiServiceWrapper
    {
        private INhomCauHoiService _nhomCauHoiService;   
        private ICauHoiService _cauHoiService;   
        private ICauTraLoiService _cauTraLoiService;   
        private INhomCauHoiMucTriNangService _nhomCauHoiMucTriNangService;   
      
        public CauHoiServiceWrapper(IServiceProvider serviceProvider) : base(serviceProvider)
        {
        }

        public INhomCauHoiService NhomCauHoi => _nhomCauHoiService ??= new NhomCauHoiService(_serviceProvider);

        public ICauHoiService CauHoi => _cauHoiService ??= new CauHoiService(_serviceProvider);

        public ICauTraLoiService CauTraLoi =>  _cauTraLoiService ??= new CauTraLoiService(_serviceProvider);
        public INhomCauHoiMucTriNangService NhomCauHoi_MucTriNang =>  _nhomCauHoiMucTriNangService ??= new NhomCauHoiMucTriNangService(_serviceProvider);

    }
}

