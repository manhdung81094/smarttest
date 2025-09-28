using Model.Base;

namespace Model.Table
{
	public class SMT_NhomCauHoi_MucTriNang : modify_infor
	{
        public int id { get; set; }
        public int id_nhomcauhoi { get; set; }
		public int id_muctrinang { get; set; } 
	}
}