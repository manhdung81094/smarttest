import { IProfileRespone } from "./IProfileRespone";
import { ITokenInfo } from "./ITokenInfo";

export interface ILoginVNPTRespone {
  token_info: ITokenInfo;
  profile: IProfileRespone;
}
