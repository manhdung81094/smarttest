using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Model.Table;

namespace Model.Respone.DeThi
{
    public class SMT_CauTrucDe_ThanhPhan_Detail 
    {
        public int id_cautrucde { get; set; }
        public string note { get; set; }
        public int type_answer { get; set; }
        public int order { get; set; }
        public decimal score { get; set; }
        public int id_nhomcauhoi { get; set; }
        public int id_chude { get; set; }
        public int id_mucdo { get; set; }
        public int so_cau { get; set; }
    }
}
