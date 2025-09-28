export enum eTypeAnswer {
  mot_lua_chon = 1,
  nhieu_lua_chon = 2,
  tu_luan = 3,
  sap_xep = 4,
  ghep_dpoi = 5,
  dien_tu = 6,
  dung_sai = 7,
}

export const eTypeAnswerDic: Record<eTypeAnswer, string> = {
  [eTypeAnswer.mot_lua_chon]: "Một lựa chọn",
  [eTypeAnswer.nhieu_lua_chon]: "Nhiều lựa chọn",
  [eTypeAnswer.tu_luan]: "Tự luận",
  [eTypeAnswer.sap_xep]: "Sắp xếp",
  [eTypeAnswer.ghep_dpoi]: "Ghép đôi",
  [eTypeAnswer.dien_tu]: "Điền từ",
  [eTypeAnswer.dung_sai]: "Đúng sai",
};

export enum eLoaiCauHoi {
  tat_ca = 0,
  trac_nghiem = 1,
  tu_luan = 2,
  dung_sai = 3,
  mot_lua_chon = 4,
  nhieu_lua_chon = 5,
  dien_tu = 6,
  ghep_doi = 7,
}

export const eLoaiCauHoiDic: Record<eLoaiCauHoi, string> = {
  [eLoaiCauHoi.tat_ca]: "Tất cả",
  [eLoaiCauHoi.trac_nghiem]: "Trắc nghiệm",
  [eLoaiCauHoi.tu_luan]: "Tự luận",
  [eLoaiCauHoi.dung_sai]: "Đúng sai",
  [eLoaiCauHoi.mot_lua_chon]: "Một lựa chọn",
  [eLoaiCauHoi.nhieu_lua_chon]: "Nhiều lựa chọn",
  [eLoaiCauHoi.dien_tu]: "Điền từ",
  [eLoaiCauHoi.ghep_doi]: "Ghép đôi",
};

export enum eMucDoNhanThuc {
  nhan_biet = 1,
  thong_hieu = 2,
  van_dung = 3,
  van_dung_cao = 4,
}

export const eMucDoNhanThucDic: Record<eMucDoNhanThuc, string> = {
  [eMucDoNhanThuc.nhan_biet]: "Nhận biết",
  [eMucDoNhanThuc.thong_hieu]: "Thông hiểu",
  [eMucDoNhanThuc.van_dung]: "Vận dụng",
  [eMucDoNhanThuc.van_dung_cao]: "Vận dụng cao",
};
