using Model.Base;
using Model.Common;
using Model.Table;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Request.DeThi
{
    public class SMT_CauTrucDe_Request
    {
        public SMT_CauTrucDe cauTrucDe { get; set; }
        public IEnumerable<SMT_CauTrucDe_Section> section { get; set; }
    }
}
