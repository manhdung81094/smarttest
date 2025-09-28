using Contract.Repository.Base;
using Contract.Service.Category; 

namespace Contract.Repository.QuyetDinh
{
    public interface IQuyetDinhRepositoryWrapper : IBaseRepository
    {
      IQuanLyHocPhanRepository QuanLyHocPhan { get; }
      IQuanLyHocPhanSubRepository QuanLyHocPhanSub { get; }
    }
}