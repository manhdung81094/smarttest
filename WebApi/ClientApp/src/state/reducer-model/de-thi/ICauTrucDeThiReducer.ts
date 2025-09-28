import { eReducerStatusBase } from "../eReducerStatusBase";
import { ISMT_ChonCauHoi_Vm } from "../../../model/respone/de-thi/ISMT_ChonCauHoi_Vm";
import { ISMT_CauTrucDeThi_Select } from "../../../model/respone/de-thi/ISMT_CauTrucDeThi_Select";
import { ISMT_CauTrucDeThi_Vm } from "../../../model/respone/de-thi/ISMT_CauTrucDeThi_Vm";
import { ISMT_CauTrucDe_Section } from "../../../model/respone/de-thi/ISMT_CauTrucDeThi_Section";

export interface ICauTrucDeThiReducer {
  status: eReducerStatusBase;
  cauTrucDeThis: ISMT_CauTrucDeThi_Select[];
  cauTrucDeThiEditing?: ISMT_CauTrucDeThi_Vm;
  chonCauHoi: ISMT_ChonCauHoi_Vm[];
  chonCauHoiEditing?: ISMT_ChonCauHoi_Vm;
  isShowChonCauHoiModal?: boolean;
  isShowEditModal?: boolean;
  idSelections: number[];
  sectionData: ISMT_CauTrucDe_Section[];
}
