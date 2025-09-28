export interface ILoginVNPTRequest {
  code: string;
  state: string;
  session_state: string;
  code_verifier: string;
}
