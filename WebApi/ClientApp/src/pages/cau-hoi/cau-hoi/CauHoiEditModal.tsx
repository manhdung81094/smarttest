import { Box, Checkbox, FormControl } from "@primer/react";
import { useEffect, useMemo, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import ComboboxTypeAnswer from "../../../components-data/combobox-typeanswer";
import ComboboxMucTriNang from "../../../components-data/muc-tri-nang/combobox-muctrinang";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import MyEditor from "../../../components-ui/sun-editor";
import TextInput from "../../../components-ui/text-input";
import { NotifyHelper } from "../../../helpers/toast";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useWindowSize } from "../../../hooks/useWindowSize";
import { eTypeAnswer } from "../../../model/common/eTypeAnswer";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import { AnswersList } from "./AnswersList";
import CauHoiViewModal from "./CauHoiViewModal";
import ComboboxMucDoNhanThuc from "../../../components-data/combobox-mucdonhanthuc";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import "../cau-hoi/scss/ckeditor-custom.scss";
import CkEditorWithMath from "../../../components-ui/ckeditor-with-math";

export interface ICauHoiEditModalProps {
  onSubmit?: (data: ISMT_Question_Answer) => void;
}

const CauHoiEditModal = (props: ICauHoiEditModalProps) => {
  const dispatch = useAppDispatch();
  const { cauHoiEditing, status, isShowViewModal } = useAppSelector(
    (x) => x.cauHoi.cauHoi
  );
  const { nhomCauHois } = useAppSelector((x) => x.cauHoi.nhomCauHoi);
  const {
    register,
    handleSubmit,
    clearErrors,
    reset,
    setError,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ISMT_Question_Answer>({
    defaultValues: cauHoiEditing,
  });
  const isShowAnswer =
    !watch("question.is_group_question") && watch("question.type_answer");

  const type_answer = watch("question.type_answer");
  const question = watch("question");

  const isChooseAnswer = useMemo(() => {
    return (
      watch("question.type_answer") === eTypeAnswer.mot_lua_chon ||
      watch("question.type_answer") === eTypeAnswer.nhieu_lua_chon
    );
  }, [watch("question.type_answer")]);
  const { height } = useWindowSize();
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const onSubmit = async (data: ISMT_Question_Answer) => {
    let hasError = false;
    const isChecked = watch("question.is_group_question");

    if (!isChecked) {
      data.answers?.forEach((answer, index) => {
        if (!answer.content || !answer.content.trim()) {
          setError(`answers.${index}.content` as any, {
            type: "manual",
            message: "Vui lòng nhập nội dung câu trả lời",
          });
          hasError = true;
        }
        answer.attach_file_data = "";
      });
      if (data.answers.length === 0) {
        hasError = true;
        NotifyHelper.Error("Vui lòng thêm câu trả lời");
      }
    } else {
      data = {
        question: {
          ...data.question,
          score: 0,
          type_answer: 0,
          is_mix_answer: false,
        },
        answers: [],
      };
    }

    if (hasError) return;

    try {
      const formData = new FormData();
      formData.append("json", JSON.stringify(data));
      dispatch(rootActions.cauHoi.cauHoi.SAVE_START(formData));

      // const response = await cauHoiApi.Insert(formData);

      // if (!response.data) {
      //   const result = response.data;
      //   NotifyHelper.Error("Lỗi: " + JSON.stringify(result));
      //   return;
      // }

      // NotifyHelper.Success("Thêm câu hỏi thành công!");
      // dispatch(rootActions.cauHoi.cauHoi.CLOSE_EDIT_MODAL(undefined));
    } catch (error) {
      console.error(error);
      NotifyHelper.Error("Lỗi khi gọi API");
    }
  };

  const handResetCorrectAnswer = () => {
    const formData = watch();
    const answers = formData.answers;

    if (Array.isArray(answers) && answers.length > 0) {
      if (
        watch("question.type_answer") !== cauHoiEditing?.question.type_answer
      ) {
        const updatedAnswers = answers.map((answer) => ({
          ...answer,
          is_correct: !isChooseAnswer,
          score: 0,
        }));
        clearErrors("answers");
        reset({ ...formData, answers: updatedAnswers });
      }
    } else {
      const defaultAnswers = Array.from({ length: 4 }, (_, i) => ({
        id: 0,
        id_question: formData.question.id,
        content: "",
        is_correct: false,
        order_correct: i + 1,
        is_fixed: false,
        display_index: i + 1,
        note: "",
        attach_file_link: "",
        attach_file_name: "",
        attach_file_type: "",
      }));
      reset({ ...formData, answers: defaultAnswers });
    }
  };

  const muc_tri_nangs = useMemo(() => {
    return cauHoiEditing?.question.id_nhomcauhoi
      ? nhomCauHois
        .find((x) => x.id === cauHoiEditing.question.id_nhomcauhoi)
        ?.muc_tri_nangs.map((g) => g.id_muctrinang) ?? []
      : [];
  }, [nhomCauHois, cauHoiEditing?.question.id_nhomcauhoi]);

  useEffect(() => {
    handResetCorrectAnswer();
  }, [watch("question.type_answer")]);

  return (
    <Modal
      isOpen
      title={cauHoiEditing?.question.id ? "Chỉnh sửa" : "Thêm mới"}
      onClose={() => {
        dispatch(rootActions.cauHoi.cauHoi.CLOSE_EDIT_MODAL(undefined));
      }}
      sx={{
        width: !isShowAnswer ? "700px" : "90vw",
      }}
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "flex",
            widows: "100%",
            height: `${height - 140}px`,
            overflow: "auto",
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px 0",
                alignItems: "flex-start",
                justifyContent: "flex-start",
              }}
            >
              <Box width={1} sx={{ display: "grid" }}>
                <FormControl>
                  <FormControl.Label>Mã</FormControl.Label>
                  <TextInput
                    register={register}
                    errors={errors}
                    required
                    name="question.code"
                    width={200}
                    validateMessage="Vui lòng điền mã"
                  />
                </FormControl>
              </Box>
              <Box width={1}>
                <Controller
                  control={control}
                  name="question.type_answer"
                  rules={{
                    required: "Vui lòng lựa chọn loại câu trả lời",
                  }}
                  render={({ field }) => (
                    <FormControl>
                      <FormControl.Label>
                        Loại câu trả lời
                      </FormControl.Label>
                      <ComboboxTypeAnswer
                        {...field}
                        onValueChanged={(value: number) => {
                          field.onChange(value);
                        }}
                      />
                      {errors.question?.type_answer && (
                        <FormControl.Validation variant="error">
                          {errors.question?.type_answer.message}
                        </FormControl.Validation>
                      )}
                    </FormControl>
                  )}
                />
                {/* {watch("question.type_answer") && (
                         <Flash variant="warning" sx={{ mt: 2 }}></Flash>
                      )} */}
              </Box>
              <Box sx={{ width: "100%" }} className="ckeditor-wrapper">
                <Controller
                  control={control}
                  rules={{ required: "Vui lòng nhập nội dung câu hỏi" }}
                  name="question.content"
                  render={({ field }) => (
                    <FormControl>
                      <FormControl.Label>Câu hỏi</FormControl.Label>
                      <Box
                        sx={{
                          width: "100%",
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        }}
                        className="ckeditor-wrapper"
                      >
                        <CkEditorWithMath
                          field={{
                            value: field.value,
                            onChange: (value: string) => {
                              field.onChange(value);
                            },
                          }}
                        />
                        {/* <CKEditor
                          editor={ClassicEditor as any}
                          data={field.value}
                          onChange={(event: any, editor: any) => {
                            const value = editor.getData();
                            field.onChange(value);
                          }}
                        /> */}
                      </Box>

                      {/* <Textarea block {...field} required /> */}
                      {errors.question?.content && (
                        <FormControl.Validation variant="error">
                          {errors.question?.content.message}
                        </FormControl.Validation>
                      )}
                    </FormControl>
                  )}
                />
              </Box>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: 2,
                  width: "100%",
                }}
              >
                <Controller
                  control={control}
                  name="question.is_group_question"
                  rules={{}}
                  render={({ field }) => (
                    <FormControl>
                      <FormControl.Label>Câu hỏi cha</FormControl.Label>
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked);
                          console.log(watch("question.is_group_question"));
                        }}
                      />
                    </FormControl>
                  )}
                />
                <Controller
                  control={control}
                  name="question.status"
                  rules={{}}
                  render={({ field }) => (
                    <FormControl>
                      <FormControl.Label>Kích hoạt</FormControl.Label>
                      <Checkbox
                        checked={field.value === 0 ? false : true}
                        onChange={(e) => {
                          field.onChange(e.target.checked === true ? 1 : 0);
                          console.log(watch("question.status"));
                        }}
                      />
                    </FormControl>
                  )}
                />
                {!watch("question.is_group_question") && (
                  <>
                    <Controller
                      control={control}
                      name="question.is_mix_answer"
                      render={({ field }) => (
                        <FormControl>
                          <FormControl.Label>Đảo câu trả lời</FormControl.Label>
                          <Checkbox
                            checked={field.value}
                            onChange={(e) => {
                              field.onChange(e.target.checked);
                            }}
                          />
                        </FormControl>
                      )}
                    />
                    <Box>
                      <FormControl>
                        <FormControl.Label>Số điểm</FormControl.Label>
                        <TextInput
                          type="number"
                          register={register}
                          errors={errors}
                          required
                          name="question.score"
                          block
                          sx={{ width: "100px" }}
                          validateMessage="Vui lòng nhập số điểm"
                        />
                      </FormControl>
                    </Box>
                    <Box width={1}>
                      <Controller
                        control={control}
                        name="question.id_muc_tri_nang"
                        rules={{ required: "Vui lòng lựa chọn mức trí năng" }}
                        render={({ field }) => (
                          <FormControl>
                            <FormControl.Label>Mức trí năng</FormControl.Label>
                            <ComboboxMucTriNang
                              {...field}
                              ids={muc_tri_nangs}
                              onValueChanged={(value: number) => {
                                field.onChange(value);
                              }}
                            />
                            {errors.question?.id_muc_tri_nang && (
                              <FormControl.Validation variant="error">
                                {errors.question?.id_muc_tri_nang.message}
                              </FormControl.Validation>
                            )}
                          </FormControl>
                        )}
                      />
                    </Box>

                    {/* <Box width={1}>
                      <Controller
                        control={control}
                        name="question.id_muc_do_nhan_thuc"
                        rules={{
                          required: "Vui lòng lựa chọn mức độ nhận thức",
                        }}
                        render={({ field }) => (
                          <FormControl>
                            <FormControl.Label>
                              Mức độ nhận thức
                            </FormControl.Label>
                            <ComboboxMucDoNhanThuc
                              {...field}
                              onValueChanged={(value: number) => {
                                field.onChange(value);
                              }}
                            />
                            {errors.question?.id_muc_do_nhan_thuc && (
                              <FormControl.Validation variant="error">
                                {errors.question?.id_muc_do_nhan_thuc.message}
                              </FormControl.Validation>
                            )}
                          </FormControl>
                        )}
                      />
                    </Box> */}
                    {/* <Box width={1}>
                      <FormControl.Label>File Audio</FormControl.Label>
                      <input
                        type="file"
                        accept="audio/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;

                          const reader = new FileReader();
                          reader.onload = (event) => {
                            const base64String = event.target?.result as string;
                            setValue("question.attach_file_link", base64String);
                            setValue("question.attach_file_name", file.name);
                            setValue("question.attach_file_type", file.type);
                          };
                          reader.readAsDataURL(file); // base64 encoding
                        }}
                      />

                      {question.attach_file_name && (
                        <Box>
                          <strong>Đã chọn:</strong> {question.attach_file_name}
                        </Box>
                      )}
                    </Box> */}
                  </>
                )}
              </Box>
            </Box>
          </Box>
          {isShowAnswer && (
            <Box
              sx={{
                borderLeft: "1px solid #ccc",
                pl: 4,
                ml: 4,
                width: "60%",
              }}
            >
              <AnswersList
                setValue={setValue}
                control={control}
                errors={errors}
                alphabet={alphabet}
                isChooseAnswer={isChooseAnswer}
                type_answer={type_answer}
              />
            </Box>
          )}
        </Box>
        <ModalActions>
          <Button
            text="Đóng"
            size="small"
            onClick={() => {
              dispatch(rootActions.cauHoi.cauHoi.CLOSE_EDIT_MODAL(undefined));
            }}
          />
          <Button
            text="Xem câu hỏi"
            size="small"
            onClick={() => {
              dispatch(rootActions.cauHoi.cauHoi.SHOW_VIEW_MODAL(watch()));
            }}
          />
          <Button
            text={cauHoiEditing?.question.id ? "Cập nhật" : "Thêm mới"}
            variant="primary"
            size="small"
            type="submit"
            isLoading={status === eReducerStatusBase.is_saving}
          />
        </ModalActions>
      </form>
      {isShowViewModal && <CauHoiViewModal data={watch()} />}
    </Modal>
  );
};

export default CauHoiEditModal;
