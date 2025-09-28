using Model.Base;

namespace Model.Table
{
    public class SMT_NhomCauHoi : modify_infor
    {
        public int id { get; set; }
        public string name{ get; set; }
        public string code{ get; set; }
        public string? note { get; set; }
        public int id_mon { get; set; }
        public bool status { get; set; }
    }
}