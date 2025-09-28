using Contract.Repository.Base;
using Contract.Repository.DeThi;
using Contract.Service.Category;

namespace Contract.Repository.DeThi
{
    public interface IDeThiRepositoryWrapper : IBaseRepository
    {
        IDotTaoDeRepository DotTaoDe { get; }
        IDeThiRepository DeThi { get; }
        IDeThiSubRepository DeThiSub { get; }
        IDeThiChiTietRepository DeThiChiTiet { get; }
        ICauTrucDeThiRepository CauTrucDeThi { get; }
        ICauTrucDeThanhPhanRepository CauTrucDeThanhPhan { get; }
        ICauTrucDeThanhPhanSubRepository CauTrucDeThanhPhanSub { get; }
        IXemDeThiRepository XemDeThi { get; }
    }
}