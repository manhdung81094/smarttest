using Model.Base;

namespace Model.Table
{
    public class PLAN_HocKyDangKy : modify_infor
    { 
        public int ky_dang_ky { get; set; }
        public int dot { get; set; }
        public int hoc_ky { get; set; }
        public string nam_hoc { get; set; }
        public DateTime tu_ngay { get; set; }
        public DateTime den_ngay { get; set; }
        public int tu_tuan { get; set; }
        public int den_tuan { get; set; }
        public string mo_ta_chi_tiet { get; set; }
        public int tu_nam { get; set; }
        public int den_nam { get; set; }
    }
}