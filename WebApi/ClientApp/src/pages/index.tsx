import { LazyPage } from "../components-ui/loadable";

export const HomePage = LazyPage(import("./home"));
export const QuanLyHocPhanPage = LazyPage(
  import("./quyet-dinh/quan-ly-hoc-phan")
);
export const MucTriNangPage = LazyPage(import("./category/muc-tri-nang"));
export const MonHocPage = LazyPage(import("./category/mon-hoc"));
export const BoMonPage = LazyPage(import("./category/bo-mon"));
export const KhoaPage = LazyPage(import("./category/khoa"));
export const DonViHanhChinhPage = LazyPage(
  import("./category/don-vi-hanh-chinh")
);
export const GiaoVienPage = LazyPage(import("./category/giao-vien"));
export const NhomCauHoiPage = LazyPage(import("./cau-hoi/nhom-cau-hoi"));
export const CauHoiPage = LazyPage(import("./cau-hoi/cau-hoi"));
export const ChuDePage = LazyPage(import("./category/chu-de"));
export const DotTaoDePage = LazyPage(import("./de-thi/dot-tao-de"));
export const DeThiPage = LazyPage(import("./de-thi/de-thi"));
export const CauTrucDeThiPage = LazyPage(
  import("./de-thi/cau-truc-de-thi/CauTrucDeThiPage")
);
export const CauTrucDeThiDetail = LazyPage(
  import("./de-thi/cau-truc-de-thi/CauTrucDeThiDetail")
);
