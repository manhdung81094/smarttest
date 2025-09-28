import {
  BoMonPage,
  KhoaPage,
  MonHocPage,
  MucTriNangPage,
  QuanLyHocPhanPage,
  GiaoVienPage,
  DonViHanhChinhPage,
  NhomCauHoiPage,
  CauHoiPage,
  ChuDePage,
  DotTaoDePage,
  CauTrucDeThiPage,
  DeThiPage,
} from "../pages";
import CauTrucDeThiDetail from "../pages/de-thi/cau-truc-de-thi/CauTrucDeThiDetail";

const routes = [
  {
    path: "/quyet-dinh-quan-ly-hoc-phan",
    component: QuanLyHocPhanPage,
  },
  {
    path: "/muc-tri-nang",
    component: MucTriNangPage,
  },
  {
    path: "/mon-hoc",
    component: MonHocPage,
  },
  {
    path: "/khoa",
    component: KhoaPage,
  },
  {
    path: "/bo-mon",
    component: BoMonPage,
  },
  {
    path: "/don-vi-hanh-chinh",
    component: DonViHanhChinhPage,
  },
  {
    path: "/giao-vien",
    component: GiaoVienPage,
  },
  {
    path: "/nhom-cau-hoi",
    component: NhomCauHoiPage,
  },
  {
    path: "/cau-hoi/nhom-cau-hoi/:id_nhom_cau_hoi/chu-de/:id_chu_de/muc-tri-nang/:id_muc_tri_nang",
    component: CauHoiPage,
  },
  {
    path: "/chu-de/:id_nhom_cau_hoi",
    component: ChuDePage,
  },
  {
    path: "/dot-tao-de",
    component: DotTaoDePage,
  },
  {
    path: "/cau-truc-de-thi",
    component: CauTrucDeThiPage,
  },
  {
    path: "/cau-truc-de-thi/:id",
    component: CauTrucDeThiDetail,
  },
  {
    path: "/de-thi",
    component: DeThiPage,
  },
];
export default routes.map((route) => {
  return {
    ...route,
  };
});
