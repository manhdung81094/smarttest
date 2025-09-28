using Model.Base;

namespace Model.Table
{
    public class SMT_ChuDe_Vm : SMT_ChuDe
    {
        public string mucdo_summary { get; set; }
        public string path_id { get; set; }
        public int level { get; set; }
        public List<SMT_NhomCauHoi_MucTriNang_Vm> muc_tri_nangs { get; set; }
    }
}