using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Request.CauHoi
{
    public class CauHoiExportRequest
    {
        public int id_chude { get; set; }
        public int id_muc_tri_nang { get; set; }
        public int id_nhomcauhoi { get; set; }
        public int id_mon { get; set; }
    }
}
