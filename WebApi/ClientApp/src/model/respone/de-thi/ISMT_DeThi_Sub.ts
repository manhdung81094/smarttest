import { ISMT_DeThi_ChiTiet } from "./ISMT_DeThi_ChiTiet";

export interface ISMT_DeThi_Sub {
  id: number;
  id_dethi: number;
  id_cautrucde_thanhphan_sub: number;
  id_question: number;
  order: number;
  is_edit: boolean;
  content_edit: string;
  id_goc: number;
}

export interface ISMT_DeThi_Sub_Vm extends ISMT_DeThi_Sub {
  chi_tiet: ISMT_DeThi_ChiTiet;
}
