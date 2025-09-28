import {
  EyeIcon,
  KebabHorizontalIcon,
  PencilIcon,
  PlusIcon,
  SyncIcon,
  TrashIcon,
  UploadIcon,
  DownloadIcon,
  DuplicateIcon,
} from "@primer/octicons-react";
import {
  ActionList,
  ActionMenu,
  Box,
  Checkbox,
  CounterLabel,
  Octicon,
  Stack,
  UnderlineNav,
  useConfirm,
} from "@primer/react";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDebounce } from "use-debounce";
import TreeviewChuDe from "../../../components-data/treeview-chude";
import { ITreeviewChuDeFocusedValue } from "../../../components-data/treeview-chude/TreeviewChuDe";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Page from "../../../components-ui/page";
import Text from "../../../components-ui/text";
import { NotifyHelper } from "../../../helpers/toast";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { useNumericParams } from "../../../hooks/useNumericParams";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { eTypeAnswer, eTypeAnswerDic } from "../../../model/common/eTypeAnswer";
import { ICauHoiSelectRequest } from "../../../model/request/cau-hoi/ICauHoiSelectRequest";
import { ISMT_Answer } from "../../../model/respone/cau-hoi/ISMT_Answer";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import CauHoiEditModal from "./CauHoiEditModal";
import CauHoiViewModal from "./CauHoiViewModal";
import ImportWord from "./ImportWord";
import { cauHoiApi } from "../../../api/cau-hoi/cauHoiApi";
import UploadFile from "./CheckDuplicate/UploadFile";
import CheckDuplicateModal from "./CheckDuplicate/CheckDuplicateModal";
import ViewMathContent from "../../../components-data/cau-hoi/view-math-content";

const CauHoiPage = () => {
  const confirm = useConfirm();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [dataView, setDataView] = useState<ISMT_Question_Answer | undefined>(
    undefined
  );
  const { mucTriNangDictionary } = useMucTriNang();
  const { height } = useWindowSize();

  const { id_chu_de, id_muc_tri_nang, id_nhom_cau_hoi } = useNumericParams([
    "id_chu_de",
    "id_muc_tri_nang",
    "id_nhom_cau_hoi",
  ]);

  const { nhomCauHois } = useAppSelector((x) => x.cauHoi.nhomCauHoi);

  const {
    isShowEditModal,
    cauHois,
    status,
    idSelections,
    isShowViewModal,
    isShowUploadModal,
    isShowUploadFileModal,
    isShowDuplicateModal,
    request,
  } = useAppSelector((x) => x.cauHoi.cauHoi);

  const source = useMemo(() => {
    return cauHois.data;
  }, [cauHois]);

  const [isDebouncingLoading] = useDebounce(status, 300);

  useEffect(() => {
    if (isDebouncingLoading === eReducerStatusBase.is_need_reload) {
      dispatch(rootActions.cauHoi.cauHoi.LOAD_START(request));
    }
    if (isDebouncingLoading === eReducerStatusBase.is_completed) {
      dispatch(rootActions.cauHoi.nhomCauHoi.LOAD_BY_ID_START(id_nhom_cau_hoi));
    }
  }, [isDebouncingLoading]);

  const nhomCauHoi_active = useMemo(() => {
    return id_nhom_cau_hoi
      ? nhomCauHois.find((x) => x.id === +id_nhom_cau_hoi)
      : null;
  }, [nhomCauHois, id_nhom_cau_hoi]);

  useEffect(() => {
    dispatch(
      rootActions.cauHoi.cauHoi.CHANGE_REQUEST({
        id_muc_tri_nang,
        id_nhomcauhoi: id_nhom_cau_hoi,
        id_chude: id_chu_de,
      })
    );
  }, [id_muc_tri_nang, id_nhom_cau_hoi, id_chu_de]);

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
      dispatch(rootActions.cauHoi.cauHoi.DELETE_START(id));
    }
  };

  const handleAddAsync = () => {
    if (!id_chu_de) {
      NotifyHelper.Error("Bạn chưa chọn chủ đề muốn thêm");
      return false;
    }
    dispatch(
      rootActions.cauHoi.cauHoi.SHOW_EDIT_MODAL({
        question: {
          id_muc_tri_nang: id_muc_tri_nang,
          id_nhomcauhoi: id_nhom_cau_hoi,
          id_chude: id_chu_de,
          id_mon: nhomCauHoi_active?.id_mon,
        },
        answers: [] as ISMT_Answer[],
      } as ISMT_Question_Answer)
    );
  };

  const mtn_active = useMemo(() => {
    if (!nhomCauHoi_active) return [];

    // 1. Loại bỏ trùng lặp theo id + id_muctrinang + id_nhomcauhoi, giữ count_question lớn nhất
    const uniqueMap = new Map<
      string,
      (typeof nhomCauHoi_active.muc_tri_nangs)[0]
    >();

    nhomCauHoi_active.muc_tri_nangs.forEach((item) => {
      const key = `${item.id_chude}_${item.id_muctrinang}_${item.id_nhomcauhoi}`;
      const existing = uniqueMap.get(key);
      if (!existing || item.count_question > existing.count_question) {
        uniqueMap.set(key, item);
      }
    });

    const filtered = Array.from(uniqueMap.values()).filter(
      (g) => id_chu_de <= 0 || id_chu_de === g.id_chude
    );

    // 2. Group và tính tổng count_question theo id_muctrinang
    const group = filtered.reduce<Record<number, number>>((acc, item) => {
      acc[item.id_muctrinang] =
        (acc[item.id_muctrinang] || 0) + item.count_question;
      return acc;
    }, {});

    return Object.entries(group).map(([id, count]) => ({
      id_muctrinang: Number(id),
      count,
    }));
  }, [nhomCauHoi_active, id_chu_de]);

  const totalCount = useMemo(() => {
    if (mtn_active)
      return mtn_active.reduce((a, b) => {
        return a + b.count;
      }, 0);
    return 0;
  }, [mtn_active]);

  const handleExportWord = async (source: any) => {
    try {
      const res = await cauHoiApi.ExportWord(source);
      // Assuming the API returns { data: ArrayBuffer, fileName: string }
      if (res && res.data) {
        handleDownload(res.data);
      }
    } catch (error) {
      // Handle error appropriately
      console.error("Export failed:", error);
    }
  };

  const handleExportExcel = async (source: any) => {
    try {
      const res = await cauHoiApi.ExportExcel(source);
      // Assuming the API returns { data: ArrayBuffer, fileName: string }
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

  const handleCheckDuplicate = () => {
    dispatch(rootActions.cauHoi.cauHoi.SHOW_UPLOAD_FILE_MODAL(undefined));
  };

  const handleCheckDuplicateData = () => {
    dispatch(
      rootActions.cauHoi.cauHoi.CHECK_DUPLICATE_START({
        id_nhomcauhoi: id_nhom_cau_hoi,
        id_chude: id_chu_de,
        id_muc_tri_nang: id_muc_tri_nang,
      })
    );
    dispatch(rootActions.cauHoi.cauHoi.SHOW_DUPLICATE_MODAL(undefined));
  };

  return (
    <Page title="Danh sách câu hỏi">
      {nhomCauHoi_active && (
        <Box sx={{ display: "flex", gap: 3 }}>
          <Box sx={{ width: "300px" }}>
            <TreeviewChuDe
              id_nhomcauhoi={id_nhom_cau_hoi}
              onFocusedChange={(value: ITreeviewChuDeFocusedValue) => {
                navigate(
                  `/cau-hoi/nhom-cau-hoi/${id_nhom_cau_hoi}/chu-de/${value.id}/muc-tri-nang/${id_muc_tri_nang}`
                );
              }}
              focusedValue={{ id: id_chu_de } as ITreeviewChuDeFocusedValue}
              height={height - 80}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box>
                <Text
                  text={`${nhomCauHoi_active.name}`}
                  sx={{ fontSize: 20, fontWeight: 700, mb: 2 }}
                />
                <br />
                <Text
                  text={`Môn: ${nhomCauHoi_active.ky_hieu} - ${nhomCauHoi_active.ten_mon} 
                    | Người tạo: ${nhomCauHoi_active.ma_cb} - ${nhomCauHoi_active.ho_ten}
                    `}
                />
              </Box>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  text="Import"
                  sx={{ mr: 1 }}
                  size="small"
                  leadingVisual={UploadIcon}
                  onClick={() => {
                    dispatch(
                      rootActions.cauHoi.cauHoi.SHOW_UPLOAD_MODAL(undefined)
                    );
                  }}
                />
                <Button
                  text="Xuất Word"
                  sx={{ mr: 1 }}
                  size="small"
                  leadingVisual={DownloadIcon}
                  onClick={() => {
                    handleExportWord(source);
                  }}
                />
                <Button
                  text="Xuất Excel"
                  sx={{ mr: 1 }}
                  size="small"
                  leadingVisual={DownloadIcon}
                  onClick={() => {
                    handleExportExcel(source);
                  }}
                />
                <Button
                  text="Check trùng"
                  sx={{ mr: 1 }}
                  size="small"
                  leadingVisual={DuplicateIcon}
                  onClick={() => {
                    handleCheckDuplicate();
                  }}
                />
                <Button
                  text="Check trùng câu hỏi"
                  sx={{ mr: 1 }}
                  size="small"
                  leadingVisual={DuplicateIcon}
                  onClick={() => {
                    handleCheckDuplicateData();
                  }}
                />
                <Button
                  text="Làm mới"
                  sx={{ mr: 1 }}
                  size="small"
                  leadingVisual={SyncIcon}
                  onClick={() => {
                    dispatch(
                      rootActions.cauHoi.cauHoi.LOAD_START({
                        id_muc_tri_nang: id_muc_tri_nang,
                        id_nhomcauhoi: id_nhom_cau_hoi,
                        id_chude: id_chu_de,
                        page_index: cauHois.page_number,
                        page_size: cauHois.page_size,
                      })
                    );
                  }}
                />
                <Button
                  text="Thêm mới"
                  leadingVisual={PlusIcon}
                  size="small"
                  variant="primary"
                  onClick={handleAddAsync}
                />
              </Box>
            </Box>
            {!mtn_active || mtn_active.length <= 0 ? (
              <Box sx={{ textAlign: "center" }}>
                <Text text="Chưa có mức trí năng được chọn" />
              </Box>
            ) : (
              <>
                <Box>
                  <UnderlineNav aria-label="Mức tri năng" sx={{ p: 0 }}>
                    <UnderlineNav.Item
                      onClick={() => {
                        navigate(
                          `/cau-hoi/nhom-cau-hoi/${id_nhom_cau_hoi}/chu-de/${id_chu_de}/muc-tri-nang/0`
                        );
                      }}
                      aria-current={id_muc_tri_nang === 0 ? "step" : undefined}
                      key={0}
                    >
                      <Stack direction="horizontal">
                        <Text text="Tất cả" />
                        <CounterLabel scheme="secondary">
                          {totalCount}
                        </CounterLabel>
                      </Stack>
                    </UnderlineNav.Item>

                    {mtn_active.map((g) => {
                      return (
                        <UnderlineNav.Item
                          onClick={() => {
                            navigate(
                              `/cau-hoi/nhom-cau-hoi/${id_nhom_cau_hoi}/chu-de/${id_chu_de}/muc-tri-nang/${g.id_muctrinang}`
                            );
                          }}
                          aria-current={
                            g.id_muctrinang === id_muc_tri_nang
                              ? "step"
                              : undefined
                          }
                        >
                          <Stack direction="horizontal">
                            <Text
                              text={
                                mucTriNangDictionary[g.id_muctrinang]?.name ??
                                `MTN ${g.id_muctrinang}`
                              }
                            />
                            <CounterLabel scheme="secondary">
                              {g.count}
                            </CounterLabel>
                          </Stack>
                        </UnderlineNav.Item>
                      );
                    })}
                  </UnderlineNav>
                </Box>
                <Box sx={{ mt: 2 }}>
                  <DataTable
                    paging={{
                      enable: true,
                      pageSize: 20,
                      pageSizeItems: [10, 20, 30],
                      isPagedFromData: true,
                      pageCount: cauHois.page_count,
                      pageIndex: cauHois.page_number,
                      totalCount: cauHois.total_count,
                      onPageIndexChanged: (value: number) => {
                        dispatch(
                          rootActions.cauHoi.cauHoi.LOAD_START({
                            id_muc_tri_nang: id_muc_tri_nang,
                            id_nhomcauhoi: id_nhom_cau_hoi,
                            page_index: value,
                            page_size: cauHois.page_size || 20,
                          } as ICauHoiSelectRequest)
                        );
                      },
                      onPageSizeChanged: (value: number) => {
                        dispatch(
                          rootActions.cauHoi.cauHoi.LOAD_START({
                            id_muc_tri_nang: id_muc_tri_nang,
                            id_nhomcauhoi: id_nhom_cau_hoi,
                            page_index: 0,
                            page_size: value,
                          } as ICauHoiSelectRequest)
                        );
                      },
                    }}
                    isLoading={status === eReducerStatusBase.is_loading}
                    selection={{
                      mode: "multiple",
                      keyExpr: "id",
                      isShowLockIcon: true,
                      selectedRowKeys: idSelections ?? [],
                      onSelectionChanged: (keys) => {
                        dispatch(rootActions.cauHoi.cauHoi.SELECTED_ID(keys));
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
                    height={`${height - 160}px`}
                    data={source}
                    columns={[
                      {
                        caption: "Mã",
                        dataField: "question.code",
                        width: "100px",
                        align: "center",
                      },
                      {
                        caption: "Câu hỏi",
                        dataField: "question.content",
                        isMainColumn: true,
                        align: "left",
                        cellRender: (data) => {
                          return (
                            <ViewMathContent content={data.question.content} />
                          );
                        },
                      },
                      {
                        caption: "Số điểm",
                        dataField: "question.score",
                        width: "100px",
                        align: "center",
                      },
                      {
                        caption: "Loại trả lời",
                        dataField: "",
                        width: "120px",
                        align: "center",
                        cellRender: (data) => {
                          return (
                            <Text
                              text={
                                eTypeAnswerDic[
                                  data.question.type_answer as eTypeAnswer
                                ]
                              }
                            />
                          );
                        },
                      },
                      {
                        caption: "Đảo câu trả lời",
                        dataField: "",
                        width: "120px",
                        align: "center",
                        cellRender: (data) => {
                          return (
                            <Box
                              sx={{ display: "flex", justifyContent: "center" }}
                            >
                              <Checkbox checked={data.question.is_mix_answer} />
                            </Box>
                          );
                        },
                      },
                      {
                        caption: "Thao tác",
                        id: "cmd",
                        width: "120px",
                        cellRender: (data: ISMT_Question_Answer) => {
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
                                        setDataView(data);
                                        dispatch(
                                          rootActions.cauHoi.cauHoi.SHOW_VIEW_MODAL(
                                            data
                                          )
                                        );
                                      }}
                                    >
                                      <ActionList.LeadingVisual>
                                        <Octicon icon={EyeIcon} />
                                      </ActionList.LeadingVisual>
                                      Xem
                                    </ActionList.Item>
                                    <ActionList.Item
                                      onClick={() => {
                                        dispatch(
                                          rootActions.cauHoi.cauHoi.SHOW_EDIT_MODAL(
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
                                        handleDeleteAsync(data.question.id);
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
                </Box>
              </>
            )}

            {isShowEditModal && <CauHoiEditModal />}
            {isShowViewModal && <CauHoiViewModal data={dataView} />}
            {isShowUploadModal && (
              <ImportWord
                id_chude={id_chu_de}
                id_muc_tri_nang={id_muc_tri_nang}
                nhomcauhoi={nhomCauHoi_active}
              />
            )}
            {isShowUploadFileModal && <UploadFile />}
            {isShowDuplicateModal && <CheckDuplicateModal />}
          </Box>
        </Box>
      )}
    </Page>
  );
};

export default CauHoiPage;
