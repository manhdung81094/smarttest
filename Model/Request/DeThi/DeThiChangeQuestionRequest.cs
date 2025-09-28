using Model.Base;
using Model.Request.Base;

namespace Model.Table
{
	public class DeThiChangeQuestionRequest
	{ 
		public int id_dethi { get; set; }
		public SMT_DeThi_ChiTiet model { get; set; }
        public bool is_save { get; set; }
    }
}