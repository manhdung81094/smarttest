using Model.Base;

namespace Model.Table
{
	public class ThongTinToChucThiRequest 
	{  
		public int hoc_ky { get; set; }
		public string nam_hoc { get; set; }
		public int id_mon { get; set; }
		public int id_thi { get; set; }
	}
}