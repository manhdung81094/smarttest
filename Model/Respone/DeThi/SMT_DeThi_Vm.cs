using Model.Base;

namespace Model.Table
{
    public class SMT_DeThi_Vm : SMT_DeThi
    {
        public string ky_hieu { get; set; }
        public string ten_mon { get; set; }
        public string ten_dot { get; set; }
        public string mo_ta { get; set; }
        public string ten_dottaode { get; set; }
        public string note { get; set; }
        public string name_hoan_vi { get; set; }
        public int id_mon { get; set; }
         
        public string? ca_thi { get; set; } 
        public DateTime? ngay_thi { get; set; }
        public string? duration { get; set; }
    }

}