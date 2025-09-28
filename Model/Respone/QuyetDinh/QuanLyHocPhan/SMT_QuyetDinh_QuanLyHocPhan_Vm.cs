using Model.Base;

namespace Model.Table
{
    public class SMT_QuyetDinh_QuanLyHocPhan_Vm
    {
        public SMT_QuyetDinh_QuanLyHocPhan quyet_dinh { get; set; }
        public List<SMT_QuyetDinh_QuanLyHocPhan_Sub> quyet_dinh_subs { get; set; }
    }
}