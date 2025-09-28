namespace Model.Request.Account
{
    public class LoginVNPTOIDCRequest
    {
        public string code { get; set; }
        public string state { get; set; }
        public string session_state { get; set; }
        public string code_verifier { get; set; }
        
        public LoginVNPTOIDCRequest()
        {
        } 
    }
}

