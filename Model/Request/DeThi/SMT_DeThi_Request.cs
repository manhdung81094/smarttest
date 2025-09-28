using Model.Base;
using Model.Request.Base;

namespace Model.Table
{
	public class SMT_DeThi_Request
    { 
		public int hoc_ky { get; set; }
		public string nam_hoc { get; set; }
		public int? id_mon { get; set; } = 0;
		public int? id_dottaode { get; set; } = 0;
	}
}