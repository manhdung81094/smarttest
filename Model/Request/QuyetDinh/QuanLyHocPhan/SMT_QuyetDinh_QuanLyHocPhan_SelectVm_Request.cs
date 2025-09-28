using Model.Base;
using Model.Request.Base;

namespace Model.Table
{
	public class SMT_QuyetDinh_QuanLyHocPhan_SelectVm_Request
	{ 
		public int? hoc_ky { get; set; }
		public string? nam_hoc { get; set; } 
		public int? ky_dang_ky { get; set; } 
	}
}