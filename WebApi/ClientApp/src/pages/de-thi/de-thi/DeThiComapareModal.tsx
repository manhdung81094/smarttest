import { Box } from "@primer/react";
import DataTable from "../../../components-ui/data-table";
import Modal from "../../../components-ui/modal";
import Text from "../../../components-ui/text";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { eTypeAnswerDic } from "../../../model/common/eTypeAnswer";
import { ISMT_Question } from "../../../model/respone/cau-hoi/ISMT_Question";
import { ISMT_DeThi_Vm } from "../../../model/respone/de-thi/ISMT_DeThi_Vm";
import { rootActions } from "../../../state/actions/rootActions";

const DeThiComapareModal = () => {
  const dispatch = useAppDispatch();
  const { height } = useWindowSize();
  const { deThiCompares } = useAppSelector((x) => x.deThi.deThi);
  const { mucTriNangs } = useMucTriNang();

  const extractQuestions = (data: ISMT_DeThi_Vm): ISMT_Question[] => {
    return (
      data.sub
        ?.map((g) => {
          try {
            return JSON.parse(
              g.data.chi_tiet.content_question
            ) as ISMT_Question;
          } catch {
            return null;
          }
        })
        .filter((q): q is ISMT_Question => q !== null) ?? []
    );
  };

  const countBy = (
    questions: ISMT_Question[],
    predicate: (q: ISMT_Question) => boolean
  ) => questions.filter(predicate).length;

  return (
    <Modal
      title="So sánh đề thi"
      isOpen={true}
      onClose={() => {
        dispatch(rootActions.deThi.deThi.CLOSE_COMPARE_MODAL(undefined));
      }}
      sx={{ width: "90vw" }}
    >
      <DataTable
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
        height={`${height - 80}px`}
        data={deThiCompares}
        columns={[
          {
            caption: "Tên đề thi",
            dataField: "name",
            align: "left",
            isMainColumn: true,
          },
          {
            caption: "Môn học",
            dataField: "ten_mon",
            align: "left",
            width: 250,
          },
          {
            caption: "Số câu hỏi",
            dataField: "",
            align: "center",
            width: 100,
            cellRender: (data) => {
              const questions = extractQuestions(data);
              return <Text text={questions.length.toString()} />;
            },
          },
          {
            caption: "Mức trí năng",
            dataField: "",
            align: "center",
            width: `${mucTriNangs.length * 100}px`,
            columns: mucTriNangs.map((item) => ({
              caption: item.name,
              align: "center",
              cellRender: (data) => {
                const questions = extractQuestions(data);
                const count = countBy(
                  questions,
                  (q) => q.id_muc_tri_nang === item.id
                );
                return <Text text={count.toString()} />;
              },
            })),
          },
          {
            caption: "Loại câu trả lời",
            dataField: "",
            align: "center",
            width: `${6 * 100}px`,
            columns: Object.entries(eTypeAnswerDic).map(([key, label]) => ({
              caption: label,
              align: "center",
              cellRender: (data) => {
                const questions = extractQuestions(data);
                const count = countBy(questions, (q) => q.type_answer === +key);
                return <Text text={count.toString()} />;
              },
            })),
          },
        ]}
      />
    </Modal>
  );
};

export default DeThiComapareModal;
