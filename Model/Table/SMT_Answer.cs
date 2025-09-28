using Model.Base;

namespace Model.Table
{
	public class SMT_Answer : modify_infor
	{
		public int id { get; set; }
		public int id_question { get; set; }
		public string content { get; set; }
		public bool is_correct { get; set; }
		public int order_correct { get; set; }
		public bool is_fixed { get; set; }
		public decimal score { get; set; }
		public int display_index { get; set; }
		public string note { get; set; }
		public string? attach_file_link { get; set; }
		public string? attach_file_name { get; set; }
		public string? attach_file_type { get; set; }
        public string? attach_file_data { get; set; }
    }
}