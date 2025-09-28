import {
  KebabHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SyncIcon,
  TrashIcon,
  UploadIcon,
} from "@primer/octicons-react";
import {
  ActionList,
  ActionMenu,
  Box,
  Checkbox,
  Octicon,
  useConfirm,
} from "@primer/react";
import { useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "use-debounce";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { useNumericParams } from "../../../hooks/useNumericParams";
import { useWindowSize } from "../../../hooks/useWindowSize";
import {
  ISMT_ChuDe,
  ISMT_ChuDe_Vm,
} from "../../../model/respone/category/ISMT_ChuDe";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import ChuDeButtonExportExcel from "./ChuDeButtonExportExcel";
import ChuDeEditModal from "./ChuDeEditModal";
import ChuDeImport from "./ChuDeImport";

const ChuDePage = () => {
  const { height } = useWindowSize();
  const dispatch = useAppDispatch();
  const { mucTriNangDictionary } = useMucTriNang();
  const {
    status,
    chuDes,
    isShowEditModal,
    isShowImportModal,
    idSelections,
    idNhomCauHoi,
  } = useAppSelector((x) => x.category.chuDe);
  const { nhomCauHois } = useAppSelector((x) => x.cauHoi.nhomCauHoi);
  const confirm = useConfirm();
  const navigate = useNavigate();
  const { id_nhom_cau_hoi } = useNumericParams(["id_nhom_cau_hoi"]);

  const nhom_cau_hoi_active = useMemo(() => {
    return id_nhom_cau_hoi
      ? nhomCauHois.find((x) => x.id === +id_nhom_cau_hoi)
      : null;
  }, [nhomCauHois, id_nhom_cau_hoi]);

  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload ||
      idNhomCauHoi !== id_nhom_cau_hoi
    ) {
      dispatch(rootActions.category.chuDe.LOAD_START(id_nhom_cau_hoi));
    }

    if (id_nhom_cau_hoi !== idNhomCauHoi && !nhom_cau_hoi_active) {
      dispatch(rootActions.cauHoi.nhomCauHoi.LOAD_BY_ID_START(id_nhom_cau_hoi));
    }
  }, [status, id_nhom_cau_hoi]);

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
      dispatch(rootActions.category.chuDe.DELETE_START(id));
    }
  };

  const muctrinangs_by_nhomcauhoi = useMemo(() => {
    return Array.from(
      new Set(
        nhom_cau_hoi_active?.muc_tri_nangs
          .map((g) => mucTriNangDictionary[g.id_muctrinang])
          .sort((a, b) => a.order - b.order) ?? []
      )
    );
  }, [nhom_cau_hoi_active]);

  return (
    <Page title="Danh sách chủ đề">
      <DataTable
        titleComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Text
              text={`Danh sách chủ đề bộ câu hỏi: ${
                nhom_cau_hoi_active?.name ?? ""
              }`}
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
                dispatch(
                  rootActions.category.chuDe.LOAD_START(id_nhom_cau_hoi)
                );
              }}
            />
            <Button
              text="Import"
              sx={{ mr: 1 }}
              size="small"
              variant="default"
              leadingVisual={UploadIcon}
              onClick={() => {
                dispatch(
                  rootActions.category.chuDe.IMPORT_OPEN_MODAL(undefined)
                );
              }}
            />
            <ChuDeButtonExportExcel />
            <Button
              text="Thêm mới"
              sx={{ mr: 1 }}
              size="small"
              variant="primary"
              leadingVisual={PlusIcon}
              onClick={() => {
                dispatch(
                  rootActions.category.chuDe.SHOW_EDIT_MODAL({
                    id_nhomcauhoi: id_nhom_cau_hoi,
                  } as ISMT_ChuDe)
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
        selection={{
          mode: "multiple",
          keyExpr: "id",
          isShowLockIcon: true,
          selectedRowKeys: idSelections ?? [],
          onSelectionChanged: (keys) => {
            dispatch(rootActions.category.chuDe.SELECTED_ID(keys));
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
        data={chuDes}
        columns={[
          {
            caption: "Tên chủ đề",
            dataField: "name",
            isMainColumn: true,
            align: "left",
            cellRender: (data: ISMT_ChuDe_Vm) => {
              return (
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Text text={"--".repeat(data.level) + " " + data.name} />
                </Box>
              );
            },
          },
          {
            caption: "Ghi chú",
            dataField: "note",
            align: "left",
          },
          {
            caption: "Kích hoạt",
            dataField: "",
            align: "center",
            width: "100px",
            cellRender: (data: ISMT_ChuDe_Vm) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Checkbox checked={data.status} />
                </Box>
              );
            },
          },
          {
            caption: "Mức trí năng",
            dataField: "",
            align: "center",
            width: `${(muctrinangs_by_nhomcauhoi.length || 1) * 100}px`,
            columns: muctrinangs_by_nhomcauhoi.map((item) => {
              return {
                caption: item.name ?? "",
                dataField: `muc_do_${item.id}`,
                width: "90px",
                align: "center",
                cellRender: (data: ISMT_ChuDe_Vm) => {
                  const total = !data.muc_tri_nangs
                    ? 0
                    : data.muc_tri_nangs
                        .filter((g) => g.id_muctrinang === item.id)
                        .reduce((a: number, b: any) => {
                          return a + b.count_question;
                        }, 0);
                  return (
                    <Box sx={{ display: "flex", justifyContent: "center" }}>
                      <Button
                        variant="default"
                        leadingVisual={PlusIcon}
                        text={total.toString()}
                        onClick={() => {
                          navigate(
                            `/cau-hoi/nhom-cau-hoi/${+(
                              id_nhom_cau_hoi ?? 0
                            )}/chu-de/${data.id}/muc-tri-nang/${item.id}`
                          );
                        }}
                      />
                    </Box>
                  );
                },
              };
            }),
          },
          {
            caption: "Thao tác",
            id: "cmd",
            width: "120px",
            cellRender: (data: ISMT_ChuDe_Vm) => {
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
                              rootActions.category.chuDe.SHOW_EDIT_MODAL(data)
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
      {isShowEditModal && <ChuDeEditModal />}
      {isShowImportModal && nhom_cau_hoi_active && (
        <ChuDeImport nhomcauhoi={nhom_cau_hoi_active} />
      )}
    </Page>
  );
};

export default ChuDePage;
