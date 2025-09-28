using Model.Base;

namespace Model.Table
{
    public class SMT_MucDo : modify_infor
    {
        public int id { get; set; }
        public string code { get; set; }
        public string name { get; set; }
        public string? note { get; set; }
        public bool status { get; set; }
        public int order { get; set; }
    }
}