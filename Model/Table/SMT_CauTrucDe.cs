using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Model.Base;

namespace Model.Table
{
    public class SMT_CauTrucDe : modify_infor
    {
        public int id { get; set; }
        public int id_mon { get; set; }
        public string name { get; set; }
        public int id_maudethi { get; set; }
        public bool is_dungtailieu { get; set; }
        public string note { get; set; }
        public int id_kieuhienthi { get; set; }
        public bool is_trondethi { get; set; }
        public int duration { get; set; }
        public bool status { get; set; }
        public int order { get; set; }
        public int so_cau_hoi { get; set; }
    }
}
