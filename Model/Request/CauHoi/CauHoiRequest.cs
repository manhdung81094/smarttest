using Model.Base;
using Model.Request.Base;

namespace Model.Table
{
	public class CauHoiSelectRequest : PagingRequest
	{ 
		public int id_muc_tri_nang { get; set; }
		public int id_nhomcauhoi { get; set; } 
		public int id_chude { get; set; }
		public int? id_mon { get; set; } = 0;
	}
}