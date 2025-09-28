import { ISMT_NhomCauHoi_MucTriNang_Vm } from "../cau-hoi/ISMT_NhomCauHoi_MucTriNang";

export interface ISMT_ChuDe {
  id: number;
  name: string;
  note?: string;
  status: boolean;
  parent_id: number;
  id_nhomcauhoi: number;
}

export interface ISMT_ChuDe_Vm extends ISMT_ChuDe {
  muc_tri_nangs: ISMT_NhomCauHoi_MucTriNang_Vm[];
  path_id: string;
  level: number;
}
