using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Model.Base;

namespace Model.Table
{
    public class SMT_CauTrucDe_ThanhPhan_Sub : modify_infor
    {
        public int id { get; set; }
        public int id_cautrucde_thanhphan { get; set; }
        public int id_nhomcauhoi { get; set; }
        public int id_chude { get; set; }
        public int id_mucdo { get; set; }
        public int so_cau { get; set; }
        public string ten_chude { get; set; }
        public string ten_muc_tri_nang { get; set; }
        public int total_question { get; set; }
        public int order { get; set; }
    }
}
