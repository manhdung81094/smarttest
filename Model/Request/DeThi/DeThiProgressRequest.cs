using Microsoft.CodeAnalysis.CSharp.Syntax;
using Model.Base;
using Model.Request.Base;

namespace Model.Table
{
	public class DeThiProgressRequest
	{ 
		public List<int> id_dethis { get; set; }
		public int status { get; set; } 
		public string content { get; set; }
		public string progress_by { get; set; } = "";
	}
}