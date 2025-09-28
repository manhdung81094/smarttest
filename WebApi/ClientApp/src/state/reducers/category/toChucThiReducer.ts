import { eReducerStatusBase } from "../../reducer-model/eReducerStatusBase";
import { IToChucThiReducer } from "../../reducer-model/category/IToChucThiReducer";
import { IToChucThiActionTypes } from "../../action-types/category/IToChucThiActions";

const iniState: IToChucThiReducer = {
  status: eReducerStatusBase.is_not_initialization,
  toChucThis: [],
};

export const ToChucThiReducer = (
  state: IToChucThiReducer = iniState,
  action: IToChucThiActionTypes
): IToChucThiReducer => {
  switch (action.type) {
    case "TO_CHUC_THI_LOAD_START":
      return {
        ...state,
        status: eReducerStatusBase.is_loading,
      };
    case "TO_CHUC_THI_LOAD_SUCCESS":
      return {
        ...state,
        status: eReducerStatusBase.is_completed,
        toChucThis: action.payload,
      };
    case "TO_CHUC_THI_LOAD_ERRR":
      return {
        ...state,
        status: eReducerStatusBase.is_completed,
      };
    default:
      return state;
  }
};
