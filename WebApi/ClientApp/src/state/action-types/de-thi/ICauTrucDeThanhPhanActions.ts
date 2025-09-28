import { generateActionTypeIds } from "../generateActionTypeIds";
import IGenericActionType from "../IGenericActionType";

export const eCauTrucDeThanhPhanActionsObj = {
  LOAD_START: {} as any,
  LOAD_SUCCESS: {} as any[],
  LOAD_ERROR: "",
  
  SAVE_START: {} as any,
  SAVE_SUCCESS: {} as any,
  SAVE_ERROR: "",

  DELETE_START: 0,
  DELETE_SUCCESS: undefined,
  DELETE_ERROR: "",

  SELECTED_ID: [] as number[],

  SHOW_EDIT_MODAL: {} as undefined | any,
  CLOSE_EDIT_MODAL: undefined,

  CHANGE_REQUEST: {} as any,
};
export const eCauTrucDeThanhPhanActionIds = generateActionTypeIds(
  eCauTrucDeThanhPhanActionsObj,
  "CAU_TRUC_DE_THANH_PHAN"
);
export type ICauTrucDeThanhPhanActionTypes = IGenericActionType<
  typeof eCauTrucDeThanhPhanActionsObj,
  "CAU_TRUC_DE_THANH_PHAN"
>;
