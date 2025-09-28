using Contract.Repository.Base;
using Contract.Service.Base;
using Contract.Service.Category; 

namespace Contract.Repository.CauHoi
{
    public interface ICauHoiServiceWrapper : IBaseService
    {
      INhomCauHoiService NhomCauHoi { get; }
      INhomCauHoiMucTriNangService NhomCauHoi_MucTriNang { get; }
      ICauHoiService CauHoi { get; }
      ICauTraLoiService CauTraLoi { get; }
    }
}
