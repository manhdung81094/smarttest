import {
  KebabHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SyncIcon,
  TrashIcon,
} from "@primer/octicons-react";
import {
  ActionList,
  ActionMenu,
  Box,
  Checkbox,
  Octicon,
  useConfirm,
} from "@primer/react";
import { useEffect } from "react";
import Moment from "react-moment";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useLayoutState } from "../../../hooks/useLayoutState";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { IQuanLyHocPhanSelectRequest } from "../../../model/request/quyet-dinh/IQuanLyHocPhanSelectRequest";
import { ISMT_QuyetDinh_QuanLyHocPhan } from "../../../model/respone/quyet-dinh/quan-ly-hoc-phan/ISMT_QuyetDinh_QuanLyHocPhan";
import { ISMT_QuyetDinh_QuanLyHocPhan_Vm } from "../../../model/respone/quyet-dinh/quan-ly-hoc-phan/ISMT_QuyetDinh_QuanLyHocPhan_Vm";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import QuanLyHocPhanEditModal from "./QuanLyHocPhanEditModal";
const mainAction = rootActions.quyetDinh.quanLyHocPhan;

const QuanLyHocPhanPage = () => {
  const confirm = useConfirm();
  const { height } = useWindowSize();
  const dispatch = useAppDispatch();
  const { hoc_ky, nam_hoc, ky_dang_ky } = useLayoutState();
  const { quanLyHocPhans, status, isShowEditModal, request } = useAppSelector(
    (x) => x.quyetDinh.quanLyHocPhan
  );
  const handleDeleteAsync = async (id: number) => {};

  useEffect(() => {
    if (status === eReducerStatusBase.is_need_reload) {
      dispatch(rootActions.quyetDinh.quanLyHocPhan.LOAD_START(request));
    }
  }, [status]);

  useEffect(() => {
    dispatch(
      rootActions.quyetDinh.quanLyHocPhan.CHANGE_REQUEST({
        hoc_ky,
        nam_hoc,
        ky_dang_ky,
      })
    );
  }, [hoc_ky, nam_hoc, ky_dang_ky]);

  return (
    <Page title="Danh sách quyết định quản lý học phần">
      <DataTable
        titleComponent={
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Box sx={{ display: "flex", gap: 2, flex: "1" }}>
              <Text
                text="Danh sách quyết định quản lý học phần"
                sx={{ fontSize: 20, fontWeight: 700 }}
              />
            </Box>
          </Box>
        }
        actionComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Button
              text="Làm mới"
              loading={status === eReducerStatusBase.is_loading}
              sx={{ mr: 1 }}
              leadingVisual={SyncIcon}
              size="small"
              onClick={() => {
                dispatch(
                  mainAction.LOAD_START({
                    hoc_ky,
                    nam_hoc,
                    ky_dang_ky,
                  } as IQuanLyHocPhanSelectRequest)
                );
              }}
            />
            <Button
              text="Thêm mới"
              sx={{ mr: 1 }}
              leadingVisual={PlusIcon}
              variant="primary"
              size="small"
              onClick={() => {
                dispatch(
                  mainAction.SHOW_EDIT_MODAL({
                    quyet_dinh: {
                      hoc_ky,
                      nam_hoc,
                      ky_dang_ky,
                      hieu_luc_den_ngay: null,
                      hieu_luc_tu_ngay: null,
                    } as ISMT_QuyetDinh_QuanLyHocPhan,
                    quyet_dinh_subs: [],
                  } as ISMT_QuyetDinh_QuanLyHocPhan_Vm)
                );
              }}
            />
          </Box>
        }
        paging={{
          pageSize: 10,
          enable: true,
          pageSizeItems: [10, 20, 30],
        }}
        emptyComponent={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text text="Không có dữ liệu" />
          </Box>
        }
        searchEnable
        height={`${height - 80}px`}
        data={quanLyHocPhans}
        columns={[
          {
            caption: "Số quyết định",
            dataField: "quyet_dinh.so_quyet_dinh",
            width: "150px",
            align: "center",
          },
          {
            caption: "Tên quyết định",
            dataField: "quyet_dinh.ten_quyet_dinh",
            isMainColumn: true,
          },
          {
            caption: "Ngày quyết định",
            dataField: "",
            width: "150px",
            align: "center",
            cellRender: (data: ISMT_QuyetDinh_QuanLyHocPhan_Vm) => {
              return (
                <Moment
                  date={data.quyet_dinh.ngay_quyet_dinh}
                  format="DD/MM/YYYY"
                />
              );
            },
          },
          {
            caption: "Hiệu lực từ ngày",
            dataField: "",
            width: "150px",
            align: "center",
            cellRender: (data: ISMT_QuyetDinh_QuanLyHocPhan_Vm) => {
              return (
                <Moment
                  date={data.quyet_dinh?.hieu_luc_tu_ngay ?? ""}
                  format="DD/MM/YYYY"
                />
              );
            },
          },
          {
            caption: "Hiệu lực đến ngày",
            dataField: "",
            width: "150px",
            align: "center",
            cellRender: (data: ISMT_QuyetDinh_QuanLyHocPhan_Vm) => {
              return (
                <Moment
                  date={data.quyet_dinh?.hieu_luc_den_ngay ?? ""}
                  format="DD/MM/YYYY"
                />
              );
            },
          },
          {
            caption: "Người ký",
            dataField: "quyet_dinh.nguoi_ky",
            width: "200px",
            align: "left",
          },
          {
            caption: "Trạng thái",
            dataField: "",
            width: "120px",
            align: "center",
            cellRender: (data: ISMT_QuyetDinh_QuanLyHocPhan_Vm) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Checkbox checked={data.quyet_dinh.status} />
                </Box>
              );
            },
          },
          {
            caption: "Thao tác",
            id: "cmd",
            width: "80px",
            cellRender: (data: ISMT_QuyetDinh_QuanLyHocPhan_Vm) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center", m: -2 }}>
                  <ActionMenu>
                    <ActionMenu.Button
                      icon={KebabHorizontalIcon}
                      size="small"
                      variant="invisible"
                    >
                      &nbsp;
                    </ActionMenu.Button>
                    <ActionMenu.Overlay width="auto">
                      <ActionList showDividers>
                        <ActionList.Item
                          onClick={() => {
                            dispatch(
                              rootActions.quyetDinh.quanLyHocPhan.SHOW_EDIT_MODAL(
                                data
                              )
                            );
                          }}
                        >
                          <ActionList.LeadingVisual>
                            <Octicon icon={PencilIcon} />
                          </ActionList.LeadingVisual>
                          Sửa
                        </ActionList.Item>
                        <ActionList.Item
                          variant="danger"
                          onClick={() => {
                            handleDeleteAsync(data.quyet_dinh.id);
                          }}
                        >
                          Xóa
                          <ActionList.LeadingVisual>
                            <Octicon icon={TrashIcon} />
                          </ActionList.LeadingVisual>
                        </ActionList.Item>
                      </ActionList>
                    </ActionMenu.Overlay>
                  </ActionMenu>
                </Box>
              );
            },
          },
        ]}
      />
      {isShowEditModal && <QuanLyHocPhanEditModal />}
    </Page>
  );
};

export default QuanLyHocPhanPage;
