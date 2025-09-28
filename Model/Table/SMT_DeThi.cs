using Model.Base;

namespace Model.Table
{
	public class SMT_DeThi : modify_infor
	{
		public int id { get; set; }
		public int id_dottaode { get; set; }
		public int id_de_goc { get; set; }
		public string name { get; set; }
		public int status { get; set; }
		public string progress_content { get; set; }
		public DateTime? progress_date { get; set; }
		public string progress_by { get; set; }
	}
}