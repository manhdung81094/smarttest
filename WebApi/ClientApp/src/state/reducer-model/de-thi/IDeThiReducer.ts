import { ISMT_DeThi_Request } from "../../../model/request/de-thi/ISMT_DeThi_Request";
import { ISMT_DeThi_Vm } from "../../../model/respone/de-thi/ISMT_DeThi_Vm";
import { ISMT_XemDeThi } from "../../../model/respone/de-thi/ISMT_XemDeThi";
import { eReducerStatusBase } from "../eReducerStatusBase";

export interface IDeThiReducer {
  status: eReducerStatusBase;
  deThis: ISMT_DeThi_Vm[];
  deThiEditing?: ISMT_DeThi_Vm;
  isShowEditModal?: boolean;
  idSelections: number[];
  request: ISMT_DeThi_Request;

  deThiChangeQuestion?: ISMT_DeThi_Vm;
  statusChangeQuestion: eReducerStatusBase;
  isShowChangeQuestionModal?: boolean;

  isShowProgressModal?: boolean;
  isShowCompareModal?: boolean;
  deThiCompares: ISMT_DeThi_Vm[];

  isShowExamModal?: boolean;
  examData: ISMT_XemDeThi;
  examHtmlContent: string;
}
