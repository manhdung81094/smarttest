using Contract.Repository.Base;
using Contract.Repository.CauHoi;
using Contract.Repository.QuyetDinh;
using Contract.Service.Category;
using Repository.Base;

namespace Contract.Repository.Category
{
  public class CauHoiRepositoryWrapper : BaseRepository, ICauHoiRepositoryWrapper
  {
    private INhomCauHoiRepository _nhomCauHoiRepository;
    private ICauHoiRepository _cauHoiRepository;
    private ICauTraLoiRepository _cauTraLoiRepository;
    private INhomCauHoiMucTriNangRepository _nhomCauHoiMucTriNangRepository;
    public CauHoiRepositoryWrapper(IDbConnectionQuerry dbConnection) : base(dbConnection)
    {
    }

    public INhomCauHoiRepository NhomCauHoi => _nhomCauHoiRepository ??= new NhomCauHoiRepository(_dbConnection);

    public ICauHoiRepository CauHoi => _cauHoiRepository ??= new CauHoiRepository(_dbConnection);

    public ICauTraLoiRepository CauTraLoi => _cauTraLoiRepository ??= new CauTraLoiRepository(_dbConnection);
    public INhomCauHoiMucTriNangRepository NhomCauHoi_MucTriNang => _nhomCauHoiMucTriNangRepository ??= new NhomCauHoiMucTriNangRepository(_dbConnection);
  }
}