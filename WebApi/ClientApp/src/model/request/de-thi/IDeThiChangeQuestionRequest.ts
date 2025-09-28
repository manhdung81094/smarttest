import { ISMT_DeThi_ChiTiet } from "../../respone/de-thi/ISMT_DeThi_ChiTiet";

export interface IDeThiChangeQuestionRequest {
  id_dethi: number;
  id_sub: number;
  model: ISMT_DeThi_ChiTiet;
  is_save: boolean;
}
