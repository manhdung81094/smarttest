using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Model.Common;
using Model.Table;
using Newtonsoft.Json;

namespace Model.Respone.DeThi
{
    public class SMT_InDeThi_Response
    {
        [JsonProperty("id")]
        public int id { get; set; }
        [JsonProperty("name")]
        public string name { get; set; }
        [JsonProperty("question")]
        public string question { get; set; }
        [JsonProperty("answers")]
        public string answers { get; set; }
        [JsonProperty("score")]
        public decimal score { get; set; }
        [JsonProperty("id_de_goc")]
        public int id_de_goc { get; set; } 
    } 
}
