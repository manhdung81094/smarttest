using Contract.Repository.Category;
using Contract.Service.Base; 
namespace Contract.Service.Category
{
    public interface ICategoryServiceWrapper : IBaseService
    {
        IHocKyDangKyService HocKyDangKy { get; }
        IMucTriNangService MucTriNang { get; }
        IMonHocService MonHoc { get; }
        IBoMonService BoMon { get; }
        IKhoaService Khoa { get; }
        IDonViHanhChinhService DonViHanhChinh { get; }
        IGiaoVienService GiaoVien { get; }
        IChuDeService ChuDe { get; }
        IToChucThiService ToChucThi { get; }
    }
}

