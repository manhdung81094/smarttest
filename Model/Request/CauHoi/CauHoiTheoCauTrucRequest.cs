using Model.Base;
using Model.Request.Base;

namespace Model.Table
{
	public class CauHoiTheoCauTrucRequest
	{ 
		public int id_chude { get; set; }
		public int id_muc_tri_nang { get; set; } 
		public int type_answer { get; set; } 
		public int top { get; set; } 
	}
}