import { ICauHoiImportRequest } from "../../../model/request/cau-hoi/ICauHoiImportRequest";
import { ICauHoiSelectRequest } from "../../../model/request/cau-hoi/ICauHoiSelectRequest";
import { ISMT_NhomCauHoi_Vm } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi_Vm";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import { IPagingResult } from "../../../model/respone/IPagingResult";
import { eReducerStatusBase } from "../eReducerStatusBase";

export interface ICauHoiReducer {
  status: eReducerStatusBase;
  cauHois: IPagingResult<ISMT_Question_Answer[]>;
  cauHoiEditing?: ISMT_Question_Answer;
  cauHoiViewing?: ISMT_Question_Answer;
  idSelections: number[];
  request: ICauHoiSelectRequest;
  isShowEditModal?: boolean;
  isShowViewModal?: boolean;
  requestImport: ICauHoiImportRequest;
  isShowUploadModal?: boolean;

  processId?: string;
  isShowProcessing?: boolean;
  isShowSearchModal?: boolean;

  isShowUploadFileModal?: boolean;
  isShowProcessFileModal?: boolean;

  duplicateData: any;
  isShowDuplicateModal?: boolean;
  isShowProcessDuplicateModal?: boolean;
}
