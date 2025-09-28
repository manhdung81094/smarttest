import { TrashIcon, TriangleRightIcon } from "@primer/octicons-react";
import {
  Box,
  BranchName,
  Stack,
  ToggleSwitch,
  useConfirm,
} from "@primer/react";
import { useEffect, useState } from "react";
import ViewCauHoi from "../../../components-data/cau-hoi/view-cau-hoi";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import { PlaceHolder } from "../../../components-ui/place-holder";
import Text from "../../../components-ui/text";
import { NotifyHelper } from "../../../helpers/toast";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { IDeThiChangeQuestionRequest } from "../../../model/request/de-thi/IDeThiChangeQuestionRequest";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import { ISMT_DeThi_Sub_Vm } from "../../../model/respone/de-thi/ISMT_DeThi_Sub";
import { IDeThi_CauHoi } from "../../../state/action-types/de-thi/IDeThiActions";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import CauHoiEditModal from "../../cau-hoi/cau-hoi/CauHoiEditModal";
import CauHoiSearchModal from "../../cau-hoi/cau-hoi/CauHoiSearchModal";

const mainActions = rootActions.deThi.deThi;

const DeThiChangeQuestionModal = () => {
  const [hideAnswer, setHideAnswer] = useState(true);
  const confirm = useConfirm();
  const [dataChoose, setDataChoose] = useState<ISMT_DeThi_Sub_Vm>(
    {} as ISMT_DeThi_Sub_Vm
  );

  const { height } = useWindowSize();
  const dispatch = useAppDispatch();
  const {
    deThiChangeQuestion,
    statusChangeQuestion,
    status,
    isShowChangeQuestionModal,
  } = useAppSelector((x) => x.deThi.deThi);
  const { isShowSearchModal, isShowEditModal } = useAppSelector(
    (x) => x.cauHoi.cauHoi
  );

  useEffect(() => {
    if (deThiChangeQuestion && !deThiChangeQuestion.sub?.length) {
      dispatch(
        rootActions.deThi.deThi.LOAD_CHITIET_START(deThiChangeQuestion.id)
      );
    }
  }, []);

  const handleChange = (data: ISMT_Question_Answer[]) => {
    if (!data.length) {
      NotifyHelper.Error("Chưa chọn câu hỏi");
      return;
    }
    const data_change = {
      ...dataChoose,
      is_edit: true,
      id_question: data[0].question.id,
      chi_tiet: {
        id_dethi_sub: dataChoose.id,
        id: dataChoose.chi_tiet.id,
        content_answers: JSON.stringify(data[0].answers),
        content_question: JSON.stringify(data[0].question),
        score: data[0].question.score,
        correct_index_answer: data[0].answers
          .filter((g) => g.is_correct)
          .map((g) => g.display_index)
          .join(","),
      },
    } as ISMT_DeThi_Sub_Vm;
    if (
      deThiChangeQuestion?.sub?.filter(
        (g) => g.data.id_question === data_change.id_question
      ).length
    ) {
      NotifyHelper.Error("Câu hỏi này đã tồn tại trong đề thi");
      return;
    }
    dispatch(
      mainActions.DOICAUHOI_SELECTED({
        data: dataChoose,
        data_change: data_change,
      } as IDeThi_CauHoi)
    );
    dispatch(rootActions.cauHoi.cauHoi.CLOSE_SEARCH_MODAL(undefined));
  };

  const handleSubmitChange = async () => {
    if (!deThiChangeQuestion) {
      NotifyHelper.Error("Dữ liệu không hợp lệ");
      return;
    }
    if (
      !deThiChangeQuestion.sub
        ?.flatMap((g) => g.data_change?.id)
        .filter((g) => g).length
    ) {
      NotifyHelper.Error("Chưa có dữ liệu thay đổi");
      return;
    }
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn lưu thay đổi?",
        cancelButtonContent: "Không",
        confirmButtonContent: "Thay đổi",
        confirmButtonType: "danger",
      })
    ) {
      let request =
        deThiChangeQuestion.sub
          ?.filter((g) => g.data_change?.id)
          .map((g) => {
            return {
              id_dethi: deThiChangeQuestion.id,
              model: g.data_change.chi_tiet,
              is_save: false,
            } as IDeThiChangeQuestionRequest;
          }) ?? [];
      if (
        await confirm({
          title: "Lưu ý",
          content: "Bạn có muốn lưu câu hỏi vào ngân hàng câu hỏi không?",
          cancelButtonContent: "Không",
          confirmButtonContent: "Có",
          confirmButtonType: "danger",
        })
      ) {
        request = request.map((g) => {
          return {
            ...g,
            is_save: true,
          };
        });
        dispatch(rootActions.deThi.deThi.CHANGE_QUESTION_START(request));
      } else {
        dispatch(rootActions.deThi.deThi.CHANGE_QUESTION_START(request));
      }
    }
  };
  const handleRemoveChange = async (data: ISMT_DeThi_Sub_Vm) => {
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn xóa thay đổi?",
        cancelButtonContent: "Không",
        confirmButtonContent: "Xóa thay đổi",
        confirmButtonType: "danger",
      })
    ) {
      dispatch(
        mainActions.DOICAUHOI_SELECTED({
          data,
          data_change: {},
        } as IDeThi_CauHoi)
      );
    }
  };
  const handleEditForm = async (data: ISMT_Question_Answer) => {
    if (!deThiChangeQuestion) {
      NotifyHelper.Error("Dữ liệu không hợp lệ");
      return;
    }
    if (
      await confirm({
        title: "Lưu ý",
        content: "Bạn có chắc chắn muốn lưu thay đổi?",
        cancelButtonContent: "Không",
        confirmButtonContent: "Thay đổi",
        confirmButtonType: "danger",
      })
    ) {
      data.question.id = 0;
      const data_change = {
        ...dataChoose,
        is_edit: true,
        id_question: 0,
        chi_tiet: {
          id_dethi_sub: dataChoose.id,
          id: dataChoose.chi_tiet.id,
          content_answers: JSON.stringify(
            data.answers.map((g) => {
              return {
                ...g,
                id: 0,
                id_question: 0,
              };
            })
          ),
          content_question: JSON.stringify(data.question),
          score: data.question.score,
          correct_index_answer: data.answers
            .filter((g) => g.is_correct)
            .map((g) => g.display_index)
            .join(","),
        },
      } as ISMT_DeThi_Sub_Vm;
      dispatch(
        mainActions.DOICAUHOI_SELECTED({
          data: dataChoose,
          data_change: data_change,
        } as IDeThi_CauHoi)
      );
      dispatch(rootActions.cauHoi.cauHoi.CLOSE_EDIT_MODAL(undefined));
    }
  };

  return (
    <Modal
      isOpen={true}
      titleComponent={
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Text
            text={`${
              isShowChangeQuestionModal ? "Đổi" : "Chỉnh sửa"
            } câu hỏi đề thi ${deThiChangeQuestion?.name}`}
          />
          <Stack direction="horizontal" align="center">
            <div id="statusAfterSwitch-toggle-label">Hiển thị câu trả lời</div>
            <ToggleSwitch
              size="small"
              sx={{
                "& .ToggleSwitch-label": {
                  display: "none",
                },
              }}
              statusLabelPosition="end"
              onChange={(value: boolean) => {
                setHideAnswer(!value);
              }}
            />
          </Stack>
        </Box>
      }
      onClose={() => {
        isShowChangeQuestionModal
          ? dispatch(mainActions.CLOSE_VIEW_DOICAUHOI_MODAL(undefined))
          : dispatch(mainActions.CLOSE_EDIT_MODAL(undefined));
      }}
      sx={{ width: "90vw", maxWidth: "90vw" }}
    >
      {statusChangeQuestion === eReducerStatusBase.is_loading && (
        <PlaceHolder line_number={5} />
      )}
      {deThiChangeQuestion?.sub &&
        statusChangeQuestion === eReducerStatusBase.is_completed && (
          <>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                height: `${height - 100}px`,
                overflow: "auto",
              }}
            >
              {deThiChangeQuestion.sub.map(
                (g: IDeThi_CauHoi, index: number) => {
                  const data_view = {
                    question: JSON.parse(g.data.chi_tiet.content_question),
                    answers: JSON.parse(g.data.chi_tiet.content_answers),
                  } as ISMT_Question_Answer;

                  const data_change_view = g.data_change.id
                    ? ({
                        question: JSON.parse(
                          g.data_change.chi_tiet.content_question
                        ),
                        answers: JSON.parse(
                          g.data_change.chi_tiet.content_answers
                        ),
                      } as ISMT_Question_Answer)
                    : undefined;

                  return (
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: "1fr 200px 1fr",
                        borderBottom: "1px dashed #ccc",
                        pb: 2,
                        alignItems: "center",
                      }}
                    >
                      <Box>
                        <ViewCauHoi
                          key={`q_${index}`}
                          index={index + 1}
                          data={data_view}
                          isHideAnswer={hideAnswer}
                        />
                      </Box>
                      <Box sx={{ display: "flex", justifyContent: "center" }}>
                        {isShowChangeQuestionModal ? (
                          <Button
                            size="small"
                            text="Đổi câu hỏi"
                            trailingVisual={TriangleRightIcon}
                            onClick={() => {
                              setDataChoose(g.data);
                              dispatch(
                                rootActions.cauHoi.cauHoi.SHOW_SEARCH_MODAL(
                                  undefined
                                )
                              );
                            }}
                          />
                        ) : (
                          <Button
                            size="small"
                            text="Sửa câu hỏi"
                            trailingVisual={TriangleRightIcon}
                            onClick={() => {
                              setDataChoose(g.data);
                              dispatch(
                                rootActions.cauHoi.cauHoi.SHOW_EDIT_MODAL({
                                  answers:
                                    data_change_view?.answers ??
                                    data_view.answers,
                                  question: {
                                    ...(data_change_view?.question ??
                                      data_view.question),
                                    id: 0,
                                  },
                                } as ISMT_Question_Answer)
                              );
                            }}
                          />
                        )}
                      </Box>
                      <Box>
                        {data_change_view && (
                          <Box sx={{ display: "flex", gap: 1, pr: 3 }}>
                            <Box sx={{ flex: 1 }}>
                              <ViewCauHoi
                                key={`qc_${index}`}
                                index={index + 1}
                                data={data_change_view}
                                isHideAnswer={hideAnswer}
                              />
                              <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                                {data_view.question.id_nhomcauhoi !==
                                  data_change_view.question.id_nhomcauhoi && (
                                  <BranchName
                                    sx={{
                                      background: "#FFF3CD",
                                      color: "#856404",
                                    }}
                                  >
                                    Khác bộ câu hỏi
                                  </BranchName>
                                )}
                                {data_view.question.id_chude !==
                                  data_change_view.question.id_chude && (
                                  <BranchName
                                    sx={{
                                      background: "#FFF3CD",
                                      color: "#856404",
                                    }}
                                  >
                                    Khác chủ đề
                                  </BranchName>
                                )}
                                {data_view.question.id_mon !==
                                  data_change_view.question.id_mon && (
                                  <BranchName
                                    sx={{
                                      background: "#FFF3CD",
                                      color: "#856404",
                                    }}
                                  >
                                    Khác môn học
                                  </BranchName>
                                )}
                                {data_view.question.id_muc_tri_nang !==
                                  data_change_view.question.id_muc_tri_nang && (
                                  <BranchName
                                    sx={{
                                      background: "#FFF3CD",
                                      color: "#856404",
                                    }}
                                  >
                                    Khác mức trí năng
                                  </BranchName>
                                )}
                              </Box>
                            </Box>
                            <Button
                              leadingVisual={TrashIcon}
                              variant="danger"
                              onClick={() => {
                                handleRemoveChange(g.data);
                              }}
                            />
                          </Box>
                        )}
                      </Box>
                    </Box>
                  );
                }
              )}
            </Box>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                mt: 3,
              }}
            >
              <Button
                text="Đóng"
                size="small"
                variant="danger"
                onClick={() => {
                  isShowChangeQuestionModal
                    ? dispatch(
                        mainActions.CLOSE_VIEW_DOICAUHOI_MODAL(undefined)
                      )
                    : dispatch(mainActions.CLOSE_EDIT_MODAL(undefined));
                }}
              />
              <Button
                text="Lưu thay đổi"
                size="small"
                variant="primary"
                loading={status === eReducerStatusBase.is_saving}
                onClick={handleSubmitChange}
              />
            </Box>
          </>
        )}
      {isShowSearchModal && (
        <CauHoiSearchModal
          isSingleValue={true}
          question={JSON.parse(dataChoose.chi_tiet.content_question)}
          onSave={(data: ISMT_Question_Answer[]) => {
            handleChange(data);
          }}
        />
      )}
      {isShowEditModal && <CauHoiEditModal onSubmit={handleEditForm} />}
    </Modal>
  );
};

export default DeThiChangeQuestionModal;
