using Contract.Repository.Base;
using Contract.Service.Base;
using Contract.Service.Category; 

namespace Contract.Repository.QuyetDinh
{
    public interface IQuyetDinhServiceWrapper : IBaseService
    {
      IQuanLyHocPhanService QuanLyHocPhan { get; }
      IQuanLyHocPhanSubService QuanLyHocPhanSub { get; }
    }
}