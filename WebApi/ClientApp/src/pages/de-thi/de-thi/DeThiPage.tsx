import {
  EyeIcon,
  IssueClosedIcon,
  KebabHorizontalIcon,
  NoteIcon,
  PencilIcon,
  SyncIcon,
  TrashIcon,
  VersionsIcon,
  ZapIcon,
} from "@primer/octicons-react";
import {
  ActionList,
  ActionMenu,
  Box,
  Octicon,
  useConfirm,
} from "@primer/react";
import { useEffect, useState } from "react";
import ComboboxDotTaoDe from "../../../components-data/dot-tao-de/combobox-dottaode";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import { eSortMode } from "../../../components-ui/data-table/DataTable";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { NotifyHelper } from "../../../helpers/toast";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useLayoutState } from "../../../hooks/useLayoutState";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { eProgress, eProgressDic } from "../../../model/common/eProgress";
import { ISMT_DeThi_Vm } from "../../../model/respone/de-thi/ISMT_DeThi_Vm";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import DeThiChangeQuestionModal from "./DeThiChangeQuestionModal";
import DeThiComapareList from "./DeThiComapareList";
import DeThiComapareModal from "./DeThiComapareModal";
import DeThiProgressModal from "./DeThiProgressModal";
import DeThiViewExamModal from "./DeThiViewExamModal";
import { xemDeThiApi } from "../../../api/de-thi/xemDeThiApi";

const DeThiPage = () => {
  const confirm = useConfirm();
  const dispatch = useAppDispatch();

  const { height } = useWindowSize();
  const { hoc_ky, nam_hoc } = useLayoutState();
  const [typeProgress, setTypeProgress] = useState<eProgress>(
    eProgress.khoi_tao
  );
  const {
    status,
    request,
    idSelections,
    deThis,
    isShowChangeQuestionModal,
    isShowProgressModal,
    deThiCompares,
    isShowCompareModal,
    isShowExamModal,
    isShowEditModal,
  } = useAppSelector((x) => x.deThi.deThi);

  useEffect(() => {
    dispatch(
      rootActions.deThi.deThi.CHANGE_REQUEST({
        hoc_ky,
        nam_hoc,
      })
    );
  }, [dispatch, hoc_ky, nam_hoc]);

  useEffect(() => {
    if (status === eReducerStatusBase.is_need_reload) {
      dispatch(rootActions.deThi.deThi.LOAD_START(request));
    }
  }, [dispatch, request, status]);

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
      dispatch(rootActions.deThi.deThi.DELETE_START(id));
    }
  };

  const handleProgressAsync = (type: eProgress) => {
    if (!idSelections.length) {
      NotifyHelper.Error(`Chưa chọn bản ghi cần ${eProgressDic[type]}`);
      return false;
    }
    const khong_hop_les =
      type === eProgress.gui_duyet
        ? deThis.filter(
            (g) =>
              idSelections.includes(g.id) && g.status !== eProgress.khoi_tao
          )
        : [];
    if (khong_hop_les.length > 0) {
      const ten_de_this = khong_hop_les.map((g) => g.name).join(", ");
      NotifyHelper.Error(`Đề thi ${ten_de_this} đã gửi duyệt`);
      return false;
    }
    setTypeProgress(type);
    dispatch(rootActions.deThi.deThi.SHOW_PROGRESS_MODAL(idSelections));
  };

  const handleDeleteMultiple = async () => {
    if (!idSelections.length) {
      NotifyHelper.Error("Chưa chọn bản ghi cần xóa!");
      return false;
    }
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa dữ liệu đã chọn?",

        cancelButtonContent: "Không xóa",
        confirmButtonContent: "Xóa",
        confirmButtonType: "danger",
      })
    ) {
      dispatch(rootActions.deThi.deThi.DELETE_MULTIPLE_START(idSelections));
    }
  };

  const handleAddCompare = (data: ISMT_DeThi_Vm) => {
    if (!deThiCompares.some((g) => g.id === data.id)) {
      dispatch(rootActions.deThi.deThi.ADD_COMPARE(data));
      if (data && !data.sub?.length) {
        dispatch(rootActions.deThi.deThi.LOAD_CHITIET_START(data.id));
      }
    }
  };

  const handleViewExam = (data: ISMT_DeThi_Vm) => {
    dispatch(
      rootActions.deThi.deThi.SHOW_EXAM({
        id: data.id,
        id_de_thi: data.id.toString(),
        id_dottaode: data.id_dottaode,
        name: data.name,
        id_de_goc: data.id_de_goc,
        status: data.status,
        progress_content: data.progress_content,
        progress_date: data.progress_date,
        progress_by: data.progress_by,
      })
    );
  };

  const handleExportPdf = async (id: number) => {
    try {
      const res = await xemDeThiApi.ExportPdf({
        id_de_thi: id,
        is_dap_an: false,
      });
      // Assuming the API returns { data: ArrayBuffer, fileName: string }
      if (res && res.data) {
        handleDownload(res.data);
      }
    } catch (error) {
      // Handle error appropriately
      console.error("Export failed:", error);
    }
  };

  const handleExportAnswer = async (id: number) => {
    try {
      const res = await xemDeThiApi.ExportAnswer({
        id_de_thi: id,
        is_dap_an: true,
      });
      if (res && res.data) {
        handleDownload(res.data);
      }
    } catch (error) {
      // Handle error appropriately
      console.error("Export failed:", error);
    }
  };

  const handleDownload = (res: any) => {
    const { FileContents, FileDownloadName, ContentType } = res;

    // Convert Base64 to binary
    const byteCharacters = atob(FileContents);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    const blob = new Blob(byteArrays, { type: ContentType });
    const url = URL.createObjectURL(blob);

    // Create a link and click to download
    const link = document.createElement("a");
    link.href = url;
    link.download = FileDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <Page title="Danh sách đề thi">
      <Box sx={{ display: "flex", gap: 2 }}>
        <Box sx={{ flex: 1 }}>
          <DataTable
            title="Danh sách đề thi"
            actionComponent={
              <Box
                sx={{ display: "flex", gap: 2, alignItems: "flex-end", mb: 2 }}
              >
                <ComboboxDotTaoDe
                  value={request.id_dottaode}
                  preText="Đợt tạo đề: "
                  onValueChanged={(value: number) => {
                    dispatch(
                      rootActions.deThi.deThi.CHANGE_REQUEST({
                        id_dottaode: value,
                      })
                    );
                  }}
                />
                <Button
                  text="Làm mới"
                  loading={status === eReducerStatusBase.is_loading}
                  sx={{ mr: 1 }}
                  leadingVisual={SyncIcon}
                  size="small"
                  onClick={() => {
                    dispatch(rootActions.deThi.deThi.LOAD_START(request));
                  }}
                />
                <Button
                  text="Xóa nhiều"
                  sx={{ mr: 1 }}
                  leadingVisual={TrashIcon}
                  variant="danger"
                  size="small"
                  disabled={!idSelections.length}
                  onClick={() => {
                    handleDeleteMultiple();
                  }}
                />
                <Button
                  text="Gửi duyệt"
                  sx={{ mr: 1 }}
                  disabled={!idSelections.length}
                  leadingVisual={VersionsIcon}
                  variant="danger"
                  size="small"
                  onClick={() => {
                    handleProgressAsync(eProgress.gui_duyet);
                  }}
                />
                <Button
                  text="Duyệt"
                  sx={{ mr: 1 }}
                  disabled={!idSelections.length}
                  leadingVisual={IssueClosedIcon}
                  variant="danger"
                  size="small"
                  onClick={() => {
                    handleProgressAsync(eProgress.duyet);
                  }}
                />

                {/* <Button
                text="Thêm mới"
                sx={{ mr: 1 }}
                leadingVisual={PlusIcon}
                variant="primary"
                size="small"
                onClick={() => {
                  dispatch(rootActions.deThi.deThi.SHOW_EDIT_MODAL(undefined));
                }}
              /> */}
              </Box>
            }
            paging={{
              enable: true,
              pageSize: 20,
              pageSizeItems: [10, 20, 30],
            }}
            isLoading={status === eReducerStatusBase.is_loading}
            selection={{
              mode: "multiple",
              keyExpr: "id",
              isShowLockIcon: true,
              selectedRowKeys: idSelections ?? [],
              onSelectionChanged: (keys) => {
                dispatch(rootActions.deThi.deThi.SELECTED_ID(keys));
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
            sortConfig={{
              enable: true,
              mode: eSortMode.ASC,
              field: "name",
            }}
            height={`${height - 80}px`}
            data={deThis}
            columns={[
              {
                caption: "Tên đề thi",
                dataField: "name",
                align: "left",
                isMainColumn: true,
              },
              {
                caption: "Môn học",
                dataField: "",
                align: "left",
                cellRender: (data: ISMT_DeThi_Vm) => {
                  return <Text text={`${data.ky_hieu} - ${data.ten_mon}`} />;
                },
              },
              {
                caption: "Đợt thi",
                dataField: "",
                align: "left",
                cellRender: (data: ISMT_DeThi_Vm) => {
                  return <Text text={`${data.ten_dot} - ${data.mo_ta}`} />;
                },
              },
              {
                caption: "Đợt tạo đề",
                dataField: "",
                align: "left",
                width: "150px",
                cellRender: (data: ISMT_DeThi_Vm) => {
                  return <Text text={`${data.ten_dottaode}`} />;
                },
              },
              {
                caption: "Đề hoán vị",
                dataField: "",
                align: "left",
                cellRender: (data: ISMT_DeThi_Vm) => {
                  return <Text text={`${data.name_hoan_vi}`} />;
                },
              },
              {
                caption: "Ghi chú",
                dataField: "",
                align: "left",
                cellRender: (data: ISMT_DeThi_Vm) => {
                  return <Text text={`${data.note}`} />;
                },
              },
              {
                caption: "Trạng thái",
                dataField: "",
                align: "center",
                width: "100px",
                cellRender: (data: ISMT_DeThi_Vm) => {
                  return <Text text={eProgressDic[data.status as eProgress]} />;
                },
              },
              {
                caption: "Thao tác",
                id: "cmd",
                width: "120px",
                cellRender: (data: ISMT_DeThi_Vm) => {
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
                                handleAddCompare(data);
                              }}
                            >
                              <ActionList.LeadingVisual>
                                <Octicon icon={ZapIcon} />
                              </ActionList.LeadingVisual>
                              So sánh đề
                            </ActionList.Item>
                            <ActionList.Item
                              onClick={() => {
                                handleViewExam(data);
                              }}
                            >
                              <ActionList.LeadingVisual>
                                <Octicon icon={EyeIcon} />
                              </ActionList.LeadingVisual>
                              Xem đề thi
                            </ActionList.Item>
                            {/* <ActionList.Item
                              onClick={() => {
                                handleExportPdf(data.id);
                                // dispatch(
                                //   rootActions.deThi.deThi.PRINT_EXAM_START("")
                                // );
                              }}
                            >
                              <ActionList.LeadingVisual>
                                <Octicon icon={NoteIcon} />
                              </ActionList.LeadingVisual>
                              In đề thi
                            </ActionList.Item> */}
                            <ActionList.Item
                              onClick={() => {
                                handleExportAnswer(data.id);
                              }}
                            >
                              <ActionList.LeadingVisual>
                                <Octicon icon={NoteIcon} />
                              </ActionList.LeadingVisual>
                              In đáp án
                            </ActionList.Item>
                            {data.status === eProgress.khoi_tao && (
                              <>
                                <ActionList.Item
                                  onClick={() => {
                                    dispatch(
                                      rootActions.deThi.deThi.SHOW_VIEW_DOICAUHOI_MODAL(
                                        data
                                      )
                                    );
                                  }}
                                >
                                  <ActionList.LeadingVisual>
                                    <Octicon icon={SyncIcon} />
                                  </ActionList.LeadingVisual>
                                  Đổi câu hỏi
                                </ActionList.Item>
                                <ActionList.Item
                                  onClick={() => {
                                    dispatch(
                                      rootActions.deThi.deThi.SHOW_EDIT_MODAL(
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
                              </>
                            )}
                          </ActionList>
                        </ActionMenu.Overlay>
                      </ActionMenu>
                    </Box>
                  );
                },
              },
            ]}
          />
        </Box>
        {deThiCompares.length > 0 && <DeThiComapareList />}
      </Box>

      {(isShowChangeQuestionModal || isShowEditModal) && (
        <DeThiChangeQuestionModal />
      )}
      {isShowProgressModal && (
        <DeThiProgressModal typeProgress={typeProgress} />
      )}
      {isShowProgressModal && (
        <DeThiProgressModal typeProgress={typeProgress} />
      )}
      {isShowCompareModal && <DeThiComapareModal />}
      {isShowExamModal && <DeThiViewExamModal />}
    </Page>
  );
};

export default DeThiPage;
