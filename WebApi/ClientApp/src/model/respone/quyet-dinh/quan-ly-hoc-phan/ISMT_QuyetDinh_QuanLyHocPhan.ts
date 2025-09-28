export interface ISMT_QuyetDinh_QuanLyHocPhan {
  id: number;
  so_quyet_dinh: string;
  ten_quyet_dinh: string;
  content: string;
  ngay_quyet_dinh: Date;
  hoc_ky: number;
  nam_hoc: string;
  ky_dang_ky: number;
  nguoi_ky: string;
  hieu_luc_tu_ngay?: Date | null;
  hieu_luc_den_ngay?: Date | null;
  status: boolean;
}
