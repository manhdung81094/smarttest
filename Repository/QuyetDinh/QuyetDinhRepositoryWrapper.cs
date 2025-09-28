using Contract.Repository.Base;
using Contract.Repository.QuyetDinh;
using Contract.Service.Category;
using Repository.Base;

namespace Contract.Repository.Category
{
  public class QuyetDinhRepositoryWrapper : BaseRepository, IQuyetDinhRepositoryWrapper
  {
    private IQuanLyHocPhanRepository _quanLyHocPhanRepository;
    private IQuanLyHocPhanSubRepository _quanLyHocPhanSubRepository;
    public QuyetDinhRepositoryWrapper(IDbConnectionQuerry dbConnection) : base(dbConnection)
    {
    }

    public IQuanLyHocPhanRepository QuanLyHocPhan => _quanLyHocPhanRepository ??= new QuanLyHocPhanRepository(_dbConnection);

        public IQuanLyHocPhanSubRepository QuanLyHocPhanSub =>  _quanLyHocPhanSubRepository ??= new QuanLyHocPhanSubRepository(_dbConnection);
    }
}