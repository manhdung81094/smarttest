import { eReducerStatusBase } from "../eReducerStatusBase";
import { IThongTinToChucThi } from "../../../model/respone/category/IThongTinToChucThi";

export interface IToChucThiReducer {
  status: eReducerStatusBase;
  toChucThis: IThongTinToChucThi[];
}
