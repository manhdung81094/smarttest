using Model.Base;

namespace Model.Table
{
	public class SMT_DeThi_Sub : modify_infor
	{
		public int id { get; set; }
		public int id_dethi { get; set; }
		public int id_cautrucde_thanhphan_sub { get; set; }
		public int id_question { get; set; }
		public int order { get; set; }
		public bool is_edit { get; set; }
		public string content_edit { get; set; }
		public int id_goc { get; set; }
	}
}