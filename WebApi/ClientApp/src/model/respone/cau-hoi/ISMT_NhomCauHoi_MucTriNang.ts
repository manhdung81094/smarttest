export interface ISMT_NhomCauHoi_MucTriNang {
  id: number;
  id_nhomcauhoi: number;
  id_muctrinang: number;
}

export interface ISMT_NhomCauHoi_MucTriNang_Vm
  extends ISMT_NhomCauHoi_MucTriNang {
  id_chude: number;
  count_question: number;
}
