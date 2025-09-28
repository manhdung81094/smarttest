using Model.Base;

namespace Model.Table
{ 
    public class ThongTinToChucThi
    {
        public int id_thi { get; set; }
        public int hoc_ky { get; set; }
        public string nam_hoc { get; set; }
        public string mo_ta { get; set; }
        public string ten_dot { get; set; }
        public DateTime ngay_thi { get; set; }
        public string ten_he { get; set; }
        public string ten_nganh { get; set; }
        public int khoahoc { get; set; }
        public int lan_thi { get; set; }
        public TimeOnly gio_bat_dau { get; set; }
        public TimeOnly gio_ket_thuc { get; set; }
        public string ten_mon { get; set; }
        public string ky_hieu { get; set; }
        public int tu_tiet { get; set; }
        public int so_tiet { get; set; }
    }
}