import { IDonViHanhChinh } from "../../../model/respone/category/IDonViHanhChinh";
import { eReducerStatusBase } from "../eReducerStatusBase";

export interface IDonViHanhChinhReducer {
  status: eReducerStatusBase;
  donViHanhChinhs: IDonViHanhChinh[];
}
