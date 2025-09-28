import { ISMT_NhomCauHoi } from "./ISMT_NhomCauHoi";
import { ISMT_NhomCauHoi_MucTriNang_Vm } from "./ISMT_NhomCauHoi_MucTriNang";

export interface ISMT_NhomCauHoi_Vm extends ISMT_NhomCauHoi {
  ho_ten: string;
  ma_cb: string;
  ten_mon: string;
  ky_hieu: string;
  muc_tri_nangs: ISMT_NhomCauHoi_MucTriNang_Vm[];
}
