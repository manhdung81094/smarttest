import { NotifyHelper } from "../../../helpers/toast";
import { eCauTrucDeThanhPhanActionsObj } from "../../action-types/de-thi/ICauTrucDeThanhPhanActions";
import { generateActionForKey, generateActions } from "../generateActions";

export const cauTrucDeThanhPhanActions = {
  ...generateActions(eCauTrucDeThanhPhanActionsObj, "CAU_TRUC_DE_THANH_PHAN"),
  ...generateActionForKey(
    eCauTrucDeThanhPhanActionsObj,
    "CAU_TRUC_DE_THANH_PHAN",
    "SAVE_SUCCESS",
    () => {
      NotifyHelper.Success("Đã cập nhật");
    }
  ),
  ...generateActionForKey(
    eCauTrucDeThanhPhanActionsObj,
    "CAU_TRUC_DE_THANH_PHAN",
    "SAVE_ERROR",
    (m: string) => {
      NotifyHelper.Error(m);
    }
  ),
  ...generateActionForKey(
    eCauTrucDeThanhPhanActionsObj,
    "CAU_TRUC_DE_THANH_PHAN",
    "DELETE_SUCCESS",
    () => {
      NotifyHelper.Success("Đã xóa");
    }
  ),
  ...generateActionForKey(
    eCauTrucDeThanhPhanActionsObj,
    "CAU_TRUC_DE_THANH_PHAN",
    "DELETE_ERROR",
    (m: string) => {
      NotifyHelper.Error(m);
    }
  ),
};
