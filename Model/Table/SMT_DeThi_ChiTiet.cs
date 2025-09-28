using Model.Base;

namespace Model.Table
{
    public class SMT_DeThi_ChiTiet : modify_infor
    {
        public int id { get; set; }
        public int id_dethi_sub { get; set; }
        public string content_question { get; set; }
        public string content_answers { get; set; }
        public string correct_index_answer { get; set; }
        public decimal score { get; set; }
    }
}