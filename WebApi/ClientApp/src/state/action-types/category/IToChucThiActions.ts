import { IThongTinToChucThiRequest } from "./../../../model/request/category/IThongTinToChucThiRequest";
import { IThongTinToChucThi } from "../../../model/respone/category/IThongTinToChucThi";
import { generateActionTypeIds } from "../generateActionTypeIds";
import IGenericActionType from "../IGenericActionType";

export const eToChucThiActionsObj = {
  LOAD_START: {} as IThongTinToChucThiRequest,
  LOAD_SUCCESS: {} as IThongTinToChucThi[],
  LOAD_ERRR: "",
};
export const eToChucThiActionIds = generateActionTypeIds(
  eToChucThiActionsObj,
  "TO_CHUC_THI"
);
export type IToChucThiActionTypes = IGenericActionType<
  typeof eToChucThiActionsObj,
  "TO_CHUC_THI"
>;
