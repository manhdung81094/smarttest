import { apiClient } from "../apiClient";
export const CAU_TRUC_DE_THANH_PHAN_ENDPOINT = "cau-truc-de-thanh-phan";
export const cauTrucDeThiApi = {
  //   SelectAll: () => apiClient.get(`${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}`),
  //   Select: () => apiClient.get(`${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}/select`),
  //   SelectAllVm: () => apiClient.get(`${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}/select-all-vm`),
  SelectByIdCauTrucDe: (id: number) =>
    apiClient.get(
      `${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}/select-by-id-cautrucde/${id}`
    ),
  //   Insert: (payload: any) =>
  //     apiClient.post(`${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}`, payload),
  //   Update: (payload: any) =>
  //     apiClient.put(`${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}`, payload),
  //   Delete: (id: number) => apiClient.delete(`${CAU_TRUC_DE_THANH_PHAN_ENDPOINT}/${id}`),
};
