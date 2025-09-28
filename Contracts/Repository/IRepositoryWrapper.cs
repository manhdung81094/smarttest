using Contract.Repository.Base;
using Contract.Repository.Category;
using Contract.Repository.CauHoi;
using Contract.Repository.Core;
using Contract.Repository.DeThi;
using Contract.Repository.QuyetDinh;

namespace Contract.Repository
{
    public interface IRepositoryWrapper : IBaseRepository
    {
        ICoreRepositoryWrapper Core { get; }
        ICategoryRepositoryWrapper Category { get; }  
        IQuyetDinhRepositoryWrapper QuyetDinh {get;}
        ICauHoiRepositoryWrapper CauHoi {get;}
        IDeThiRepositoryWrapper DeThi {get;}
    }
}

