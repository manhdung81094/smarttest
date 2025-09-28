export enum eProgress {
  khoi_tao = 0,
  gui_duyet = 1,
  duyet = 2,
  tu_choi = 3,
}

export const eProgressDic: Record<eProgress, string> = {
  [eProgress.khoi_tao]: "Khởi tạo",
  [eProgress.gui_duyet]: "Gửi duyệt",
  [eProgress.duyet]: "Duyệt",
  [eProgress.tu_choi]: "Từ chối",
};
