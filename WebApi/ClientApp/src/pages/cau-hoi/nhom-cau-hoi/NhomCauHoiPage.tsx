import {
  KebabHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SyncIcon,
  TrashIcon,
  UploadIcon,
  VersionsIcon,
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
import { useNavigate } from "react-router-dom";
import { useDebounce } from "use-debounce";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { ISMT_NhomCauHoi_Vm } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi_Vm";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import NhomCauHoiButtonExportExcel from "./NhomCauHoiButtonExportExcel";
import NhomCauHoiEditModal from "./NhomCauHoiEditModal";
import NhomCauHoiImport from "./NhomCauHoiImport";
import { eSortMode } from "../../../components-ui/data-table/DataTable";
import NhomCauHoiMucTriNangEditModal from "./NhomCauHoiMucTriNangEditModal";

const NhomCauHoiPage = () => {
  const { height } = useWindowSize();
  const dispatch = useAppDispatch();
  const { mucTriNangDictionary } = useMucTriNang();
  const {
    status,
    nhomCauHois,
    isShowEditModal,
    idSelections,
    isShowImportModal,
    nhomCauHoiAddMucTriNang,
  } = useAppSelector((x) => x.cauHoi.nhomCauHoi);
  const confirm = useConfirm();
  const navigate = useNavigate();

  console.log(nhomCauHois);

  useEffect(() => {
    if (
      status === eReducerStatusBase.is_not_initialization ||
      status === eReducerStatusBase.is_need_reload
    ) {
      dispatch(rootActions.cauHoi.nhomCauHoi.LOAD_START(undefined));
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
      dispatch(rootActions.cauHoi.nhomCauHoi.DELETE_START(id));
    }
  };

  const removeQuestion = async (
    id_nhomcauhoi: number,
    id_muctrinang: number
  ) => {
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa bộ câu hỏi này?",
        cancelButtonContent: "Không xóa",
        confirmButtonContent: "Xóa",
        confirmButtonType: "danger",
      })
    ) {
      dispatch(
        rootActions.cauHoi.nhomCauHoi.DELETE_BO_CAU_HOI_START({
          id_nhomcauhoi: id_nhomcauhoi,
          id_muctrinang: id_muctrinang,
        })
      );
      console.log(status);
    }
  };

  return (
    <Page title="Bộ câu hỏi">
      <DataTable
        titleComponent={
          <Box sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}>
            <Text
              text="Danh sách bộ câu hỏi"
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
                dispatch(rootActions.cauHoi.nhomCauHoi.LOAD_START(undefined));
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
                  rootActions.cauHoi.nhomCauHoi.IMPORT_OPEN_MODAL(undefined)
                );
              }}
            />
            <NhomCauHoiButtonExportExcel />
            <Button
              text="Thêm mới"
              sx={{ mr: 1 }}
              size="small"
              variant="primary"
              leadingVisual={PlusIcon}
              onClick={() => {
                dispatch(
                  rootActions.cauHoi.nhomCauHoi.SHOW_EDIT_MODAL(undefined)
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
        data={nhomCauHois}
        sortConfig={{
          enable: true,
          mode: eSortMode.ASC,
          field: "code",
        }}
        selection={{
          mode: "multiple",
          keyExpr: "id",
          isShowLockIcon: true,
          selectedRowKeys: idSelections ?? [],
          onSelectionChanged: (keys) => {
            dispatch(rootActions.cauHoi.nhomCauHoi.SELECTED_ID(keys));
          },
        }}
        columns={[
          {
            caption: "Mã",
            dataField: "code",
            width: "80px",
            align: "center",
          },
          {
            caption: "Tên bộ câu hỏi",
            dataField: "name",
            isMainColumn: true,
            align: "left",
            width: "200px",
          },
          // {
          //   caption: "Ghi chú",
          //   dataField: "note",
          //   align: "left",
          // },
          {
            caption: "Môn học",
            dataField: "",
            width: "200px",
            align: "left",
            cellRender: (data: ISMT_NhomCauHoi_Vm) => {
              return <Text text={`${data.ky_hieu} - ${data.ten_mon}`} />;
            },
          },
          {
            caption: "Người tạo",
            dataField: "ho_ten",
            align: "left",
            width: "130px",
          },
          {
            caption: "Mức trí năng",
            dataField: "",
            width: 300,
            align: "center",
            cellRender: (data: ISMT_NhomCauHoi_Vm) => {
              // 1. Loại bỏ trùng lặp theo id + id_muctrinang + id_nhomcauhoi, giữ count_question lớn nhất
              const uniqueMap = new Map<
                string,
                (typeof data.muc_tri_nangs)[0]
              >();

              data.muc_tri_nangs.forEach((item) => {
                const key = `${item.id_chude}_${item.id_muctrinang}_${item.id_nhomcauhoi}`;
                const existing = uniqueMap.get(key);
                if (
                  !existing ||
                  item.count_question > existing.count_question
                ) {
                  uniqueMap.set(key, item);
                }
              });

              const filtered = Array.from(uniqueMap.values()).filter(
                (g) => g.id_chude
              );

              const group = filtered.reduce<Record<number, number>>(
                (acc, item) => {
                  acc[item.id_muctrinang] =
                    (acc[item.id_muctrinang] || 0) + item.count_question;
                  return acc;
                },
                {}
              );

              const groupedMucTriNangs = Object.entries(group).map(
                ([id, count]) => ({
                  id_muctrinang: Number(id),
                  count,
                })
              );

              return (
                <Box sx={{ display: "grid", gap: 1 }}>
                  {groupedMucTriNangs.map((g, idx) => (
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "12fr 1fr",
                      }}
                      key={g.id_muctrinang}
                    >
                      <Box sx={{ display: "grid", gap: 1 }}>
                        <Button
                          variant="default"
                          size="small"
                          sx={{
                            height: "28px",
                            textAlign: "left",
                          }}
                          count={g.count}
                          labelWrap={true}
                          text={`${
                            mucTriNangDictionary[g.id_muctrinang]?.name ?? ""
                          }`}
                          onClick={() => {
                            navigate(
                              `/cau-hoi/nhom-cau-hoi/${data.id}/chu-de/0/muc-tri-nang/${g.id_muctrinang}`
                            );
                          }}
                        />
                      </Box>
                      <Box
                        sx={{
                          display: "grid",
                          gap: 1,
                          alignItems: "center",
                          marginLeft: "10px",
                        }}
                      >
                        <Button
                          size="small"
                          onClick={() =>
                            removeQuestion(data.id, g.id_muctrinang)
                          }
                          leadingVisual={TrashIcon}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              );
            },
          },
          {
            caption: "Kích hoạt",
            dataField: "",
            align: "center",
            width: "80px",
            cellRender: (data: ISMT_NhomCauHoi_Vm) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Checkbox checked={data.status} />
                </Box>
              );
            },
          },
          {
            caption: "Chủ đề",
            dataField: "",
            width: "80px",
            align: "center",
            cellRender: (data: ISMT_NhomCauHoi_Vm) => {
              return (
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Button
                    // text={`Danh sách`}
                    leadingVisual={VersionsIcon}
                    onClick={() => {
                      navigate(`/chu-de/${data.id}`);
                    }}
                  />
                </Box>
              );
            },
          },
          {
            caption: "Thao tác",
            id: "cmd",
            width: "120px",
            cellRender: (data: ISMT_NhomCauHoi_Vm) => {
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
                              rootActions.cauHoi.nhomCauHoi.SHOW_ADD_MUCTRINANG_MODAL(
                                data
                              )
                            );
                          }}
                        >
                          <ActionList.LeadingVisual>
                            <Octicon icon={PlusIcon} />
                          </ActionList.LeadingVisual>
                          Thêm mức độ
                        </ActionList.Item>
                        <ActionList.Item
                          onClick={() => {
                            dispatch(
                              rootActions.cauHoi.nhomCauHoi.SHOW_EDIT_MODAL(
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
      {isShowEditModal && <NhomCauHoiEditModal />}
      {isShowImportModal && <NhomCauHoiImport />}
      {nhomCauHoiAddMucTriNang && <NhomCauHoiMucTriNangEditModal />}
    </Page>
  );
};

export default NhomCauHoiPage;
