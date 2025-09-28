using Model.Base;

namespace Model.Table
{
	public class SMT_Question_Answer
	{
		public SMT_Question question { get; set; }
		public List<SMT_Answer> answers { get; set; }
	}
	public class SMT_Question_Answer_WithThanhPhanSub
	{
		public SMT_Question_Answer question_answers { get; set; }
		public SMT_CauTrucDe_ThanhPhan_Sub thanh_phan_sub { get; set; } 
	}
}