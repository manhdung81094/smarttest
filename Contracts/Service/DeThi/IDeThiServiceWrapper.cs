using Contract.Service.Base;
using Contract.Service.DeThi;

namespace Contract.Repository.DeThi
{
    public interface IDeThiServiceWrapper : IBaseService
    {
        IDotTaoDeService DotTaoDe { get; }
        IDeThiService DeThi { get; }
        IDeThiSubService DeThiSub { get; } 
        IDeThiChiTietService DeThiChiTiet { get; }
        ICauTrucDeThiService CauTrucDeThi { get; }
        ICauTrucDeThanhPhanService CauTrucDeThanhPhan{ get; }
        ICauTrucDeThanhPhanSubService CauTrucDeThanhPhanSub { get; }
        IXemDeThiService XemDeThi { get; }
    }
}
