using Model.Base;

namespace Model.Table
{
    public class SMT_ChuDe : modify_infor
    {
        public int id { get; set; }
        public string name { get; set; }
        public string? note { get; set; }
        public int parent_id { get; set; }
        public int id_nhomcauhoi { get; set; }
        public bool status { get; set; }
    }
}