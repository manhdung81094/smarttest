import { IDeThi_CauHoi } from "../../../state/action-types/de-thi/IDeThiActions";
import { ISMT_DeThi } from "./ISMT_DeThi";

export interface ISMT_DeThi_Vm extends ISMT_DeThi {
  ky_hieu: string;
  ten_mon: string;
  ten_dot: string;
  mo_ta: string;
  ten_dottaode: string;
  note: string;
  name_hoan_vi: string;
  sub?: IDeThi_CauHoi[];
  id_mon: number;
}

export interface ISMT_XemDeThi extends ISMT_DeThi {
  id_de_thi: string;
}
