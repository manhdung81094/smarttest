import { IQuanLyHocPhanSelectRequest } from "../../../model/request/quyet-dinh/IQuanLyHocPhanSelectRequest";
import { ISMT_QuyetDinh_QuanLyHocPhan_Vm } from "../../../model/respone/quyet-dinh/quan-ly-hoc-phan/ISMT_QuyetDinh_QuanLyHocPhan_Vm";
import { eReducerStatusBase } from "../eReducerStatusBase";

export interface IQuanLyHocPhanReducer {
  status: eReducerStatusBase;
  quanLyHocPhans: ISMT_QuyetDinh_QuanLyHocPhan_Vm[];
  quanLyHocPhanEditing?: ISMT_QuyetDinh_QuanLyHocPhan_Vm;
  isShowEditModal?: boolean;
  idSelections: number[];
  request: IQuanLyHocPhanSelectRequest;
}
