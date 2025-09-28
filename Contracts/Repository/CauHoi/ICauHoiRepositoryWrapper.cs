using Contract.Repository.Base; 

namespace Contract.Repository.CauHoi
{
    public interface ICauHoiRepositoryWrapper : IBaseRepository
    {
      INhomCauHoiRepository NhomCauHoi { get; }
      ICauHoiRepository CauHoi { get; }
      INhomCauHoiMucTriNangRepository NhomCauHoi_MucTriNang { get; }
      ICauTraLoiRepository CauTraLoi { get; }
    }
}