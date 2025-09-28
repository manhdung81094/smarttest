import { combineReducers } from "redux";
import { authReducer } from "./auth/authReducer";
import { boMonReducer } from "./category/boMonReducer";
import { donViHanhChinhReducer } from "./category/donViHanhChinhReducer";
import { giaoVienReducer } from "./category/giaoVienReducer";
import { hocKyDangKyReducer } from "./category/hocKyDangKyReducer";
import { khoaReducer } from "./category/khoaReducer";
import { monHocReducer } from "./category/monHocReducer";
import { mucTriNangReducer } from "./category/mucTriNangReducer";
import { nhomCauHoiReducer } from "./cau-hoi/nhomCauHoiReducer";
import { layoutReducer } from "./common/layoutReducer";
import { cauHoiReducer } from "./cau-hoi/cauHoiReducer";
import { chuDeReducer } from "./category/chuDeReducer";
import { QuanLyHocPhanReducer } from "./quyet-dinh/quanLyHocPhanReducer";
import { ToChucThiReducer } from "./category/toChucThiReducer";
import { dotTaoDeReducer } from "./de-thi/dotTaoDeReducer";
import { cauTrucDeThiReducer } from "./de-thi/cauTrucDeThiReducer";
import { deThiReducer } from "./de-thi/deThiReducer";

const reducers = combineReducers({
  auth: authReducer,
  common: combineReducers({
    layout: layoutReducer,
  }),
  category: combineReducers({
    hocKyDangKy: hocKyDangKyReducer,
    mucTriNang: mucTriNangReducer,
    monHoc: monHocReducer,
    khoa: khoaReducer,
    donViHanhChinh: donViHanhChinhReducer,
    boMon: boMonReducer,
    giaoVien: giaoVienReducer,
    chuDe: chuDeReducer,
    toChucThi: ToChucThiReducer,
  }),
  cauHoi: combineReducers({
    nhomCauHoi: nhomCauHoiReducer,
    cauHoi: cauHoiReducer,
  }),
  quyetDinh: combineReducers({
    quanLyHocPhan: QuanLyHocPhanReducer,
  }),
  deThi: combineReducers({
    dotTaoDe: dotTaoDeReducer,
    cauTrucDeThi: cauTrucDeThiReducer,
    deThi: deThiReducer,
  }),
});

export default reducers;

export type RootState = ReturnType<typeof reducers>;
