import { eReducerStatusBase } from "../eReducerStatusBase";
import { IMucTriNang } from "../../../model/respone/category/IMucTriNang";

export interface IMucTriNangReducer {
  status: eReducerStatusBase;
  mucTriNangs: IMucTriNang[];
  mucTriNangEditing?: IMucTriNang;
  isShowEditModal?: boolean;
}
