using Model.Base;

namespace Model.Table
{
	public class SMT_QuyetDinh_QuanLyHocPhan_Sub : modify_infor
	{
		public int id { get; set; }
		public int id_quyet_dinh { get; set; }
		public int id_mon { get; set; }
		public string id_cb { get; set; } 
	}
}