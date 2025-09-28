import { Box, Checkbox } from "@primer/react";
import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import { cauHoiApi } from "../../../api/cau-hoi/cauHoiApi";
import ComboboxChuDe from "../../../components-data/chu-de/combobox-chude";
import ComboboxMonHoc from "../../../components-data/mon-hoc/combobox-monhoc";
import ComboboxMucTriNang from "../../../components-data/muc-tri-nang/combobox-muctrinang";
import ComboboxNhomCauHoi from "../../../components-data/nhom-cau-hoi/combobox-nhomcauhoi";
import Button from "../../../components-ui/button";
import DataTable from "../../../components-ui/data-table";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import Text from "../../../components-ui/text";
import TextInput from "../../../components-ui/text-input";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { eTypeAnswer, eTypeAnswerDic } from "../../../model/common/eTypeAnswer";
import { ICauHoiSelectRequest } from "../../../model/request/cau-hoi/ICauHoiSelectRequest";
import { ISMT_Question } from "../../../model/respone/cau-hoi/ISMT_Question";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import { IPagingResult } from "../../../model/respone/IPagingResult";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import ViewMathContent from "../../../components-data/cau-hoi/view-math-content";

export interface CauHoiSearchModalProps {
  onSave: (data: ISMT_Question_Answer[]) => void;
  isSingleValue?: boolean;
  question: ISMT_Question;
}

const CauHoiSearchModal = (props: CauHoiSearchModalProps) => {
  const dispatch = useAppDispatch();
  const { height } = useWindowSize();
  const [request, setRequest] = useState<ICauHoiSelectRequest>({
    id_mon: props.question.id_mon,
    id_chude: props.question.id_chude,
    id_muc_tri_nang: props.question.id_muc_tri_nang,
    id_nhomcauhoi: props.question.id_nhomcauhoi,
  } as ICauHoiSelectRequest);
  const [dataSelections, setDataSelections] = useState<ISMT_Question_Answer[]>(
    []
  );
  const [status, setStatus] = useState<eReducerStatusBase>(
    eReducerStatusBase.is_not_initialization
  );
  const [data, setData] = useState<IPagingResult<ISMT_Question_Answer[]>>(
    {} as IPagingResult<ISMT_Question_Answer[]>
  );

  const handleLoadData = async () => {
    setStatus(eReducerStatusBase.is_loading);
    const res = await cauHoiApi.SelectPaging({
      ...request,
      page_size: 20,
      page_index: request?.page_index ?? 0,
    });
    setData(res.data);
    setStatus(eReducerStatusBase.is_completed);
  };

  const debouncedRequest = useDebounce(request, 500)[0];

  useEffect(() => {
    setDataSelections([]);
    handleLoadData();
  }, [debouncedRequest]);

  const source = useMemo(() => {
    if (!data?.data?.length) return [];
    return data.data.map((g) => {
      return {
        ...g,
        id: g.question.id,
      };
    });
  }, [data]);

  return (
    <Modal
      isOpen={true}
      titleComponent={
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text text="Tìm kiếm câu hỏi" />
          <Box sx={{ display: "flex", gap: 1 }}>
            <ComboboxMonHoc
              value={request.id_mon}
              onValueChanged={(value: number) => {
                setRequest((prev) => {
                  return {
                    ...prev,
                    id_mon: value,
                  };
                });
              }}
            />
            <ComboboxNhomCauHoi
              id_mon={request.id_mon ?? 0}
              value={request.id_nhomcauhoi}
              onValueChanged={(value: number) => {
                setRequest((prev) => {
                  return {
                    ...prev,
                    id_nhomcauhoi: value,
                  };
                });
              }}
            />
            <ComboboxChuDe
              id_nhomcauhoi={request.id_nhomcauhoi}
              value={request.id_chude}
              onValueChanged={(value: number) => {
                setRequest((prev) => {
                  return {
                    ...prev,
                    id_chude: value,
                  };
                });
              }}
            />
            <ComboboxMucTriNang
              value={request.id_muc_tri_nang}
              onValueChanged={(value: number) => {
                setRequest((prev) => {
                  return {
                    ...prev,
                    id_muc_tri_nang: value,
                  };
                });
              }}
            />
            <TextInput
              placeholder="Nhập mã hoặc nội dung câu hỏi"
              size="small"
              width={400}
              value={request.search_key}
              onChange={(e) => {
                setRequest((prev) => {
                  return {
                    ...prev,
                    search_key: e.target.value,
                  };
                });
              }}
            />
          </Box>
        </Box>
      }
      onClose={() => {
        dispatch(rootActions.cauHoi.cauHoi.CLOSE_SEARCH_MODAL(undefined));
      }}
      sx={{ width: "90vw" }}
    >
      <Box>
        <DataTable
          paging={{
            enable: true,
            pageSize: 20,
            pageSizeItems: [10, 20, 30],
            isPagedFromData: true,
            pageCount: data?.page_count,
            pageIndex: data?.page_number,
            totalCount: data?.total_count,
            onPageIndexChanged: (value: number) => {
              setRequest((prev) => {
                return {
                  ...prev,
                  page_index: value,
                };
              });
            },
            onPageSizeChanged: (value: number) => {
              setRequest((prev) => {
                return {
                  ...prev,
                  page_size: value,
                };
              });
            },
          }}
          isLoading={status === eReducerStatusBase.is_loading}
          selection={{
            mode: props.isSingleValue ? "single" : "multiple",
            keyExpr: "id",
            selectedRowKeys: dataSelections?.map((g) => g.question.id) ?? [],
            onSelectionChanged: (keys) => {
              const data = source.filter((g) => keys.includes(g.id));
              setDataSelections(data);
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
                return <ViewMathContent content={data.question.content} />;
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
                      eTypeAnswerDic[data.question.type_answer as eTypeAnswer]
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
                  <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Checkbox checked={data.question.is_mix_answer} />
                  </Box>
                );
              },
            },
          ]}
        />
      </Box>
      <ModalActions>
        <Button
          text="Chọn"
          size="small"
          variant="primary"
          onClick={() => {
            props.onSave(dataSelections);
          }}
        />
        <Button
          text="Đóng"
          size="small"
          onClick={() => {
            dispatch(rootActions.cauHoi.cauHoi.CLOSE_SEARCH_MODAL(undefined));
          }}
        />
      </ModalActions>
    </Modal>
  );
};

export default CauHoiSearchModal;
