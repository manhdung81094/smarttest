import { ISMT_DotTaoDe } from "./../../../model/respone/de-thi/ISMT_DotTaoDe";
import { eReducerStatusBase } from "../eReducerStatusBase";
import { ISMT_DotTaoDe_Request } from "../../../model/request/de-thi/ISMT_DotTaoDe_Request";

export interface IDotTaoDeReducer {
  status: eReducerStatusBase;
  dotTaoDes: ISMT_DotTaoDe[];
  dotTaoDeEditing?: ISMT_DotTaoDe;
  isShowEditModal?: boolean;
  idSelections: number[];
  request: ISMT_DotTaoDe_Request;
  processId?: string;
  isShowProcessing?: boolean;
}
