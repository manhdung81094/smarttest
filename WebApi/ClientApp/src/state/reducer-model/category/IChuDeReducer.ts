import { ISMT_ChuDe } from "./../../../model/respone/category/ISMT_ChuDe";
import { ISMT_ChuDe_Vm } from "../../../model/respone/category/ISMT_ChuDe";
import { eReducerStatusBase } from "../eReducerStatusBase";

export interface IChuDeReducer {
  status: eReducerStatusBase;
  chuDes: ISMT_ChuDe_Vm[];
  chuDeEditing?: ISMT_ChuDe;
  isShowEditModal?: boolean;
  idSelections: number[];
  idNhomCauHoi: number;
  isShowImportModal?: boolean;
}
