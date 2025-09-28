using Model.Base;

namespace Model.Table
{
    public class SMT_QuyetDinh_QuanLyHocPhan : modify_infor
    {
        public int id { get; set; }
        public string so_quyet_dinh { get; set; }
        public string ten_quyet_dinh { get; set; }
        public string content { get; set; }
        public DateTime ngay_quyet_dinh { get; set; }
        public int hoc_ky { get; set; }
        public string nam_hoc { get; set; }
        public int ky_dang_ky { get; set; }
        public string nguoi_ky { get; set; }
        public DateTime? hieu_luc_tu_ngay { get; set; } = null;
        public DateTime? hieu_luc_den_ngay { get; set; } = null;
        public bool status { get; set; }
    }
}