using Model.Base;

namespace Model.Table
{
	public class SMT_NhomCauHoi_Vm : SMT_NhomCauHoi
	{
		public string ho_ten { get; set; }
		public string ma_cb { get; set; }
		public string ten_mon { get; set; }
		public string ky_hieu { get; set; }
		public List<SMT_NhomCauHoi_MucTriNang_Vm> muc_tri_nangs { get; set; } 
	} 
}