import { ICauHoiSelectRequest } from "./../../../model/request/cau-hoi/ICauHoiSelectRequest";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import { generateActionTypeIds } from "../generateActionTypeIds";
import IGenericActionType from "../IGenericActionType";
import { IPagingResult } from "../../../model/respone/IPagingResult";
import { ICauHoiImportRequest } from "../../../model/request/cau-hoi/ICauHoiImportRequest";
import { IProcessRequest } from "../../../model/request/IProcessRequest";

export const eCauHoiActionsObj = {
  LOAD_START: {} as ICauHoiSelectRequest,
  LOAD_SUCCESS: {} as IPagingResult<ISMT_Question_Answer[]>,
  LOAD_ERRR: "",

  SAVE_START: {} as any,
  SAVE_SUCCESS: {} as any,
  SAVE_ERROR: "",

  DELETE_START: 0,
  DELETE_SUCCESS: undefined,
  DELETE_ERROR: "",

  SELECTED_ID: [] as number[],

  SHOW_EDIT_MODAL: {} as undefined | ISMT_Question_Answer,
  CLOSE_EDIT_MODAL: undefined,

  SHOW_VIEW_MODAL: {} as ISMT_Question_Answer,
  CLOSE_VIEW_MODAL: undefined,

  CHANGE_REQUEST: {} as any,

  IMPORT_WORD_CHANGE_REQUEST: {} as any,
  IMPORT_WORD_START: {} as IProcessRequest<FormData>,
  IMPORT_WORD_SUCCESS: undefined,
  IMPORT_WORD_ERROR: "",
  IMPORT_WORD_CLOSE_PROCESSING_MODAL: undefined,

  SHOW_UPLOAD_MODAL: undefined,
  CLOSE_UPLOAD_MODAL: undefined,

  IMPORT_FILE_START: {} as IProcessRequest<FormData>,
  IMPORT_FILE_SUCCESS: undefined,
  IMPORT_FILE_ERROR: "",
  IMPORT_FILE_CLOSE_PROCESSING_MODAL: undefined,

  SHOW_UPLOAD_FILE_MODAL: undefined,
  CLOSE_UPLOAD_FILE_MODAL: undefined,

  CHECK_DUPLICATE_START: {} as any,
  CHECK_DUPLICATE_SUCCESS: {} as any,
  CHECK_DUPLICATE_ERROR: "",

  SHOW_DUPLICATE_MODAL: undefined,
  CLOSE_DUPLICATE_MODAL: undefined,

  SHOW_SEARCH_MODAL: undefined,
  CLOSE_SEARCH_MODAL: undefined,
};
export const eCauHoiActionIds = generateActionTypeIds(
  eCauHoiActionsObj,
  "CAU_HOI"
);
export type ICauHoiActionTypes = IGenericActionType<
  typeof eCauHoiActionsObj,
  "CAU_HOI"
>;
