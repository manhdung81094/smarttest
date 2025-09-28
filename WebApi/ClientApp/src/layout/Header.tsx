import { ChevronDownIcon, PencilIcon } from "@primer/octicons-react";
import { Box, Breadcrumbs, IconButton } from "@primer/react";
import { useAppDispatch } from "../hooks/useAppDispatch";
import { useLayoutState } from "../hooks/useLayoutState";
import { rootActions } from "../state/actions/rootActions";
import { useLocation, useNavigate } from "react-router-dom";
import ComboboxNamHoc from "../components-data/combobox-namhoc";
import ComboboxHocKy from "../components-data/combobox-hocky";
// import SinhVienSearch from "../components-data/sinh-vien-search/SinhVienSearch";


const Header = () => {
  const { hoc_ky, nam_hoc } = useLayoutState();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const is_nhap_hoc = ["/tong-hop-nhap-hoc", "/thu-phi-nhap-hoc"].includes(
    location.pathname
  );
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        // backgroundColor: "rgba(255,255,255,0.7)",
        p: 3,
        height: "54px",
        // borderBottom:"1px solid",
        // borderBottomColor:"border.default"
      }}
    >
      <Box sx={{ pl: 1, flex: 1 }}>
        <Breadcrumbs>
          <Breadcrumbs.Item href="#">Trang chủ</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#">Danh mục</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#" selected>
            Khoản nộp
          </Breadcrumbs.Item>
        </Breadcrumbs>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Box sx={{m:1}}>
          <ComboboxNamHoc
            value={nam_hoc}
            trailingAction={ChevronDownIcon}
            variant="invisible"
            onValueChanged={(value) => {
              dispatch(rootActions.common.layout.CHANGE_NAM_HOC(value))
            }}
            placeHolder="Chọn năm học"
            sx={{backgroundColor: "fff"}}
          />
        </Box>
        <Box sx={{m:1}}>
        <Box sx={{ m: 1 }}>
          <ComboboxHocKy
            value={hoc_ky}
            trailingAction={ChevronDownIcon}
            variant="invisible"
            onValueChanged={(value) => {
              dispatch(rootActions.common.layout.CHANGE_HOC_KY(value));
            }}
            placeHolder="Chọn học kỳ"
            sx={{
              backgroundColor: "#fff",
            }}
          />
        </Box>
        </Box>
        <Box sx={{m:1}}>
        {/* <SinhVienSearch
            is_nhap_hoc={is_nhap_hoc}
            onSinhVienSelected={() => {}}
          /> */}
        </Box>
      </Box>
    </Box>
  );
};

export default Header;
