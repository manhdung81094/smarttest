import { IPagingRequest } from "../IPagingRequest";

export interface ICauHoiSelectRequest extends IPagingRequest {
  id_muc_tri_nang: number;
  id_nhomcauhoi: number;
  id_chude: number;
  id_mon?: number;
}
