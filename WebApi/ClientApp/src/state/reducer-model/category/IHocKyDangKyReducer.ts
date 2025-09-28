import { IHocKyDangKy } from "../../../model/respone/category/IHocKyDangKy";
import { eReducerStatusBase } from "../eReducerStatusBase";

export interface IHocKyDangKyReducer {
  status: eReducerStatusBase;
  hocKyDangKys: IHocKyDangKy[];
  hocKyDangKyEditing?: IHocKyDangKy | null;
  isShowEditModal: boolean;
}
