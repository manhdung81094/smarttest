using Contract.Repository.Base;
using Contract.Service.Category; 

namespace Contract.Repository.Category
{
    public interface ICategoryRepositoryWrapper : IBaseRepository
    {
       IHocKyDangKyRepository HocKyDangKy { get; }
       IMonHocRepository Monhoc { get; }
       IMucTriNangRepository MucTriNang { get; }
       IBoMonRepository BoMon { get; }
       IKhoaRepository Khoa { get; }
       IDonViHanhChinhRepository DonViHanhChinh { get; }
       IGiaoVienRepository GiaoVien { get; }
       IChuDeRepository ChuDe { get; }
       IToChucThiRepository ToChucThi { get; }
    }
}