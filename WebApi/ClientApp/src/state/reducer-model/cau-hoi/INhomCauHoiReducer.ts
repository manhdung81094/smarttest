import { eReducerStatusBase } from "../eReducerStatusBase";
import { ISMT_NhomCauHoi_Vm } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi_Vm";
import { ISMT_NhomCauHoi } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi";

export interface INhomCauHoiReducer {
  status: eReducerStatusBase;
  nhomCauHois: ISMT_NhomCauHoi_Vm[];
  nhomCauHoiEditing?: ISMT_NhomCauHoi_Vm;
  isShowEditModal?: boolean;
  isShowImportModal?: boolean;
  idSelections: number[];
  nhomCauHoiAddMucTriNang?: ISMT_NhomCauHoi_Vm | undefined;
  searchNhomCauHoiById: ISMT_NhomCauHoi;
}
