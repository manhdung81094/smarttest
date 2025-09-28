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
import { useDebounce } from "use-debounce";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { IMucTriNang } from "../../../model/respone/category/IMucTriNang";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import MucTriNangEditModal from "./MucTriNangEditModal";

const MucTriNangPage = () => {
  const { height } = useWindowSize();
  const dispatch = useAppDispatch();
  const { status, mucTriNangs, isShowEditModal } = useAppSelector(
    (x) => x.category.mucTriNang
  );
  const confirm = useConfirm();

  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.category.mucTriNang.LOAD_START(undefined));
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
      dispatch(rootActions.category.mucTriNang.DELETE_START(id));
    }
  };

  return (
    <Page title="Mức trí năng">
      <DataTable
        titleComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Text
              text="Danh sách mức trí năng"
              sx={{ fontSize: 20, fontWeight: 700 }}
            />
          </Box>
        }
        actionComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Button
              text="Làm mới"
              loading={status === eReducerStatusBase.is_loading}
              sx={{ mr: 1 }}
              size="small"
              leadingVisual={SyncIcon}
              onClick={() => {
                dispatch(rootActions.category.mucTriNang.LOAD_START(undefined));
              }}
            />
            <Button
              text="Thêm mới"
              sx={{ mr: 1 }}
              size="small"
              variant="primary"
              leadingVisual={PlusIcon}
              onClick={() => {
                dispatch(
                  rootActions.category.mucTriNang.SHOW_EDIT_MODAL(undefined)
                );
              }}
            />
          </Box>
        }
        paging={{
          enable: true,
          pageSize: 20,
          pageSizeItems: [10, 20, 30],
        }}
        isLoading={
          useDebounce(status === eReducerStatusBase.is_loading, 300)[0]
        }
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
        data={mucTriNangs}
        columns={[
          {
            caption: "Mã",
            dataField: "code",
            width: "100px",
            align: "center",
          },
          {
            caption: "Tên",
            dataField: "name",
            isMainColumn: true,
            align: "left",
          },
          {
            caption: "Ghi chú",
            dataField: "note",
            align: "left",
          },
          {
            caption: "Thứ tự",
            dataField: "order",
            align: "center",
            width: "100px",
          },
          {
            caption: "Kích hoạt",
            dataField: "",
            align: "center",
            width: "100px",
            cellRender: (data: IMucTriNang) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Checkbox checked={data.status} />
                </Box>
              );
            },
          },
          {
            caption: "Thao tác",
            id: "cmd",
            width: "120px",
            cellRender: (data: IMucTriNang) => {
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
                              rootActions.category.mucTriNang.SHOW_EDIT_MODAL(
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
      {isShowEditModal && <MucTriNangEditModal />}
    </Page>
  );
};

export default MucTriNangPage;
