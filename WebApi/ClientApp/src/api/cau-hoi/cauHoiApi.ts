import { ICauHoiSelectRequest } from "../../model/request/cau-hoi/ICauHoiSelectRequest";
import { IProcessRequest } from "../../model/request/IProcessRequest";
import { ISMT_Question_Answer } from "../../model/respone/cau-hoi/ISMT_Question_Answer";
import { apiClient } from "../apiClient";
export const CAU_HOI_ENDPOINT = "cau-hoi";
export const cauHoiApi = {
  SelectAll: () => apiClient.get(`${CAU_HOI_ENDPOINT}`),
  SelectById: (id: number) => apiClient.get(`${CAU_HOI_ENDPOINT}/${id}`),
  SelectPaging: (payload: ICauHoiSelectRequest) =>
    apiClient.post(`${CAU_HOI_ENDPOINT}/select-paging`, payload),
  Insert: (payload: any) => apiClient.post(`${CAU_HOI_ENDPOINT}`, payload),
  Update: (payload: any) => apiClient.put(`${CAU_HOI_ENDPOINT}`, payload),
  Delete: (id: number) => apiClient.delete(`${CAU_HOI_ENDPOINT}/${id}`),
  ImportWord: (data: IProcessRequest<FormData>) =>
    apiClient.upload(
      `${CAU_HOI_ENDPOINT}/import-word/${data.process_id}`,
      data.payload
    ),
  ExportWord: (payload: any) =>
    apiClient.post(`${CAU_HOI_ENDPOINT}/export-word`, payload),
  ExportExcel: (payload: any) =>
    apiClient.post(`${CAU_HOI_ENDPOINT}/export-excel`, payload),
  CheckDuplicate: (payload: ICauHoiSelectRequest) =>
    apiClient.post(`${CAU_HOI_ENDPOINT}/check-duplicate`, payload),
};
