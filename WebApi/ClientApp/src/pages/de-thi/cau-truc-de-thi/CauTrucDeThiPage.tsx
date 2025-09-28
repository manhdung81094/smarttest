import {
  KebabHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SyncIcon,
  TrashIcon,
  DownloadIcon,
} from "@primer/octicons-react";
import Page from "../../../components-ui/page";
import DataTable from "../../../components-ui/data-table";
import Text from "../../../components-ui/text";
import Button from "../../../components-ui/button";
import {
  ActionList,
  ActionMenu,
  Box,
  Octicon,
  useConfirm,
} from "@primer/react";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { rootActions } from "../../../state/actions/rootActions";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import { useEffect } from "react";
import CauTrucDethiEditModal from "./CauTrucDeThiEditModal";
import { ISMT_CauTrucDeThi_Select } from "../../../model/respone/de-thi/ISMT_CauTrucDeThi_Select";
import { cauTrucDeThiApi } from "../../../api/de-thi/cauTrucDeThiApi";
import { eSortMode } from "../../../components-ui/data-table/DataTable";
import { NotifyHelper } from "../../../helpers/toast";

const CauTrucDeThiPage = () => {
  const confirm = useConfirm();
  const { height } = useWindowSize();
  const dispatch = useAppDispatch();
  const { status, cauTrucDeThis, isShowEditModal, idSelections } =
    useAppSelector((state) => state.deThi.cauTrucDeThi);

  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.deThi.cauTrucDeThi.LOAD_START(undefined));
    }
  }, [status]);

  const handleDeleteAsync = async (id: number) => {
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa dữ liệu này?",
        cancelButtonContent: "Không xóa",
        confirmButtonContent: "Xóa",
        confirmButtonType: "danger",
      })
    ) {
      dispatch(rootActions.deThi.cauTrucDeThi.DELETE_START(id));
    }
  };

  // Add this function inside your component
  const handleExportExcel = async () => {
    try {
      const response = await cauTrucDeThiApi.ExportExcel([]);
      if (response.data) {
        handleDownloadFile(
          response.data?.FileContents,
          response.data?.FileDownloadName,
          response.data?.ContentType
        );
      }
    } catch (error) {
      console.error("Export error:", error);
      // Show error message if needed
    }
  };

  const handleDownloadFile = (
    fileContent: string,
    fileName: string,
    contentType: string
  ) => {
    try {
      // Create blob from base64 string
      const byteCharacters = atob(fileContent);
      const byteNumbers = new Array(byteCharacters.length);

      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }

      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: contentType });

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", fileName);

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

 const handleDeleteMultiple = async () => {
    if (!idSelections.length) {
      NotifyHelper.Error("Chưa chọn bản ghi cần xóa");
      return;
    }
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa dữ liệu này?",
        cancelButtonContent: "Không xóa",
        confirmButtonContent: "Xóa",
        confirmButtonType: "danger",
      })
    ) {
      dispatch(rootActions.deThi.cauTrucDeThi.DELETE_MULTIPLE_START(idSelections));
    }
  };

  return (
    <Page title="Danh sách cấu trúc đề thi">
      <DataTable
        titleComponent={
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Box sx={{ display: "flex", gap: 2, flex: "1" }}>
              <Text
                text="Danh sách cấu trúc đề thi"
                sx={{ fontSize: 20, fontWeight: 700 }}
              />
            </Box>
          </Box>
        }
        actionComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Button
              text="Export"
              sx={{ mr: 1 }}
              size="small"
              leadingVisual={DownloadIcon}
              onClick={() => {
                handleExportExcel();
              }}
            />
            <Button
              text="Làm mới"
              loading={status === eReducerStatusBase.is_loading}
              sx={{ mr: 1 }}
              leadingVisual={SyncIcon}
              size="small"
              onClick={() => {
                rootActions.deThi.cauTrucDeThi.LOAD_START(undefined);
              }}
            />
            <Button
              text="Xóa nhiều"
              loading={status === eReducerStatusBase.is_deleting}
              sx={{ mr: 1 }}
              variant="danger"
              leadingVisual={TrashIcon}
              size="small"
              onClick={handleDeleteMultiple}
            />
            <Button
              text="Thêm mới"
              sx={{ mr: 1 }}
              leadingVisual={PlusIcon}
              variant="primary"
              size="small"
              onClick={() => {
                dispatch(
                  rootActions.deThi.cauTrucDeThi.SHOW_EDIT_MODAL(undefined)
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
        sortConfig={{
          enable: true,
          mode: eSortMode.ASC,
          field: "name",
        }}
        selection={{
          mode: "multiple",
          keyExpr: "id",
          isShowLockIcon: true,
          selectedRowKeys: idSelections ?? [],
          onSelectionChanged: (keys) => {
            dispatch(rootActions.deThi.cauTrucDeThi.SELECTED_ID(keys));
          },
        }}
        isLoading={status === eReducerStatusBase.is_loading}
        searchEnable
        height={`${height - 80}px`}
        data={cauTrucDeThis}
        columns={[
          {
            caption: "Tên",
            dataField: "name",
            align: "left",
          },
          {
            caption: "Số câu hỏi",
            width: "150px",
            dataField: "so_cau_hoi",
            align: "center",
          },
          {
            caption: "Kiểu hiển thị",
            dataField: "is_kieuhienthi",
            width: "150px",
            align: "center",
            cellRender: (data: ISMT_CauTrucDeThi_Select) => {
              switch (data.id_kieuhienthi) {
                case 1:
                  return <Text text="Toàn bộ đề" />;
                case 2:
                  return <Text text="Hiển thị từng phần" />;
                case 3:
                  return <Text text="Hiển thị từng câu" />;
                case 4:
                  return <Text text="Thời gian cho phần" />;
                case 5:
                  return <Text text="Thời gian cho từng câu" />;
                case 6:
                  return (
                    <Text text="Thời gian cho cả đề - mỗi câu hỏi có thời gian tối đa" />
                  );
                default:
                  return <Text text="" />;
              }
            },
          },
          {
            caption: "Thời gian",
            dataField: "duration",
            width: "150px",
            align: "center",
          },
          {
            caption: "Ngân hàng câu hỏi",
            dataField: "ten_ngan_hang_cau_hoi",
            align: "center",
          },
          {
            caption: "Dùng tại liệu khi thi",
            dataField: "is_dungtailieu",
            width: "200px",
            align: "center",
            cellRender: (data: ISMT_CauTrucDeThi_Select) => {
              return data.is_dungtailieu ? (
                <Text text="Cho phép sử dụng tài liệu" />
              ) : (
                <Text text="Không được phép" />
              );
            },
          },
          {
            caption: "Trạng thái",
            dataField: "status",
            width: "120px",
            align: "center",
          },
          {
            caption: "Thao tác",
            id: "cmd",
            width: "80px",
            cellRender: (data: ISMT_CauTrucDeThi_Select) => {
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
                            // Open edit modal
                            dispatch(
                              rootActions.deThi.cauTrucDeThi.SHOW_EDIT_MODAL(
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
                            // Handle delete action
                            handleDeleteAsync(data.id);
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
      {isShowEditModal && <CauTrucDethiEditModal />}
    </Page>
  );
};

export default CauTrucDeThiPage;
