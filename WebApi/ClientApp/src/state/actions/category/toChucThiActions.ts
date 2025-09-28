import { NotifyHelper } from "../../../helpers/toast";
import { eToChucThiActionsObj } from "../../action-types/category/IToChucThiActions";
import { generateActionForKey, generateActions } from "../generateActions";

export const toChucThiActions = {
  ...generateActions(eToChucThiActionsObj, "TO_CHUC_THI"),
};
