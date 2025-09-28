using Model.Base;

namespace Model.Table
{
    public class SMT_CauTrucDe_ThanhPhan : modify_infor
    {
        public int id { get; set; }
        public int id_cautrucde { get; set; }
        public string note { get; set; }
        public int type_answer { get; set; }
        public int order { get; set; }
        public decimal coefficient { get; set; }
        public bool is_fixed { get; set; }
        public int so_cau_hoi { get; set; }
        public int total_question { get; set; }
    }
}
