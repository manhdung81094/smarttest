using Model.Base;

namespace Model.Table
{
	public class SMT_DotTaoDe : modify_infor
	{
		public int id { get; set; }
		public int id_thi { get; set; }
		public int id_cautrucde { get; set; }
		public string ten_dottaode { get; set; }
		public bool is_trungcauhoi { get; set; }
		public string note { get; set; }
		public int so_de { get; set; }
		public int so_hoan_vi { get; set; }
		public string ten_de_tiento { get; set; }
		public string ten_de_hauto { get; set; }
		public int ten_de_dodai { get; set; }
		public int ten_de_sobatdau { get; set; }
		public int id_mon { get; set; }
	}
}