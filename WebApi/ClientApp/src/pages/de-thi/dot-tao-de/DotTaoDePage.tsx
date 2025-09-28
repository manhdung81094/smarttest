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
import ProcessModal from "../../../components-data/process-modal";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useLayoutState } from "../../../hooks/useLayoutState";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { ISMT_DotTaoDe_Request } from "../../../model/request/de-thi/ISMT_DotTaoDe_Request";
import { ISMT_DotTaoDe } from "../../../model/respone/de-thi/ISMT_DotTaoDe";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import DotTaoDeEditModal from "./DotTaoDeEditModal";
import { eSortMode } from "../../../components-ui/data-table/DataTable";
import { NotifyHelper } from "../../../helpers/toast";

const DotTaoDePage = () => {
  const confirm = useConfirm();
  const dispatch = useAppDispatch();

  const { height } = useWindowSize();
  const { hoc_ky, nam_hoc } = useLayoutState();
  const {
    status,
    dotTaoDes,
    request,
    idSelections,
    isShowEditModal,
    processId,
    isShowProcessing,
  } = useAppSelector((x) => x.deThi.dotTaoDe);

  useEffect(() => {
    if (status === eReducerStatusBase.is_need_reload) {
      dispatch(rootActions.deThi.dotTaoDe.LOAD_START(request));
    }
  }, [status]);

  useEffect(() => {
    dispatch(
      rootActions.deThi.dotTaoDe.CHANGE_REQUEST({
        hoc_ky,
        nam_hoc,
      } as ISMT_DotTaoDe_Request)
    );
  }, [hoc_ky, nam_hoc]);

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
      dispatch(rootActions.deThi.dotTaoDe.DELETE_START(id));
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
      dispatch(rootActions.deThi.dotTaoDe.DELETE_MULTIPLE_START(idSelections));
    }
  };
  return (
    <Page title="Danh sách đợt tạo đề">
      <DataTable
        title="Danh sách đợt tạo đề"
        actionComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Button
              text="Làm mới"
              loading={status === eReducerStatusBase.is_loading}
              sx={{ mr: 1 }}
              leadingVisual={SyncIcon}
              size="small"
              onClick={() => {
                dispatch(rootActions.deThi.dotTaoDe.LOAD_START(request));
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
                dispatch(rootActions.deThi.dotTaoDe.SHOW_EDIT_MODAL(undefined));
              }}
            />
          </Box>
        }
        paging={{
          enable: true,
          pageSize: 20,
          pageSizeItems: [10, 20, 30],
        }}
        sortConfig={{
          enable: true,
          mode: eSortMode.ASC,
          field: "ten_dottaode",
        }}
        isLoading={status === eReducerStatusBase.is_loading}
        selection={{
          mode: "multiple",
          keyExpr: "id",
          isShowLockIcon: true,
          selectedRowKeys: idSelections ?? [],
          onSelectionChanged: (keys) => {
            dispatch(rootActions.deThi.dotTaoDe.SELECTED_ID(keys));
          },
        }}
        emptyComponent={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text text="Chưa có dữ liệu" />
          </Box>
        }
        searchEnable
        height={`${height - 80}px`}
        data={dotTaoDes}
        columns={[
          {
            caption: "Tên đợt",
            dataField: "ten_dottaode",
            align: "left",
            isMainColumn: true,
          },
          {
            caption: "Số đề thi",
            dataField: "",
            width: "200px",
            columns: [
              {
                caption: "Đề gốc",
                dataField: "so_de",
                align: "center",
              },
              {
                caption: "Hoán vị",
                dataField: "so_hoan_vi",
                align: "center",
              },
            ],
          },
          {
            caption: "Mã đề",
            dataField: "",
            width: "400px",
            columns: [
              {
                caption: "Tiền tố",
                dataField: "ten_de_tiento",
                align: "center",
              },
              {
                caption: "Hậu tố",
                dataField: "ten_de_hauto",
                align: "center",
              },
              {
                caption: "Bắt đầu",
                dataField: "ten_de_sobatdau",
                align: "center",
              },
              {
                caption: "Độ dài",
                dataField: "ten_de_dodai",
                align: "center",
              },
            ],
          },
          {
            caption: "Trùng câu hỏi cho các đề gốc",
            dataField: "",
            width: "100px",
            align: "left",
            cellRender: (data: ISMT_DotTaoDe) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Checkbox checked={data.is_trungcauhoi} />
                </Box>
              );
            },
          },
          {
            caption: "Ghi chú",
            dataField: "note",
            width: "200px",
            align: "left",
          },

          {
            caption: "Thao tác",
            id: "cmd",
            width: "120px",
            cellRender: (data: ISMT_DotTaoDe) => {
              return (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    m: -2,
                  }}
                >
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
                              rootActions.deThi.dotTaoDe.SHOW_EDIT_MODAL(data)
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
      {isShowEditModal && <DotTaoDeEditModal />}
      {processId && isShowProcessing && (
        <ProcessModal
          process_id={processId}
          onClose={() => {
            dispatch(
              rootActions.deThi.dotTaoDe.CLOSE_PROCESSING_MODAL(undefined)
            );
          }}
        />
      )}
    </Page>
  );
};

export default DotTaoDePage;
