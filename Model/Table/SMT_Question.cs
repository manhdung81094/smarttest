using Model.Base;

namespace Model.Table
{
	public class SMT_Question : modify_infor
	{
		public int id { get; set; }
		public int parent_id { get; set; }
		public string code { get; set; }
		public string content { get; set; }
		public decimal score { get; set; }
		public int id_mon { get; set; }
		public int id_chude { get; set; }
		public int status { get; set; }
		public int id_nhomcauhoi { get; set; }
		public int type_answer { get; set; }
		public bool is_mix_answer { get; set; }
		public bool is_group_question { get; set; }
		public int id_muc_tri_nang { get; set; }
		public string? attach_file_link { get; set; }
		public string? attach_file_name { get; set; }
		public string? attach_file_type { get; set; }
        public int id_muc_do_nhan_thuc { get; set; }
    }
}