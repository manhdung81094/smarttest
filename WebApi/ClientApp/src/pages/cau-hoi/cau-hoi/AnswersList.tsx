import { PlusIcon } from "@primer/octicons-react";
import { Box, FormControl } from "@primer/react";
import { Controller, useWatch } from "react-hook-form";
import Button from "../../../components-ui/button";
import { eTypeAnswer } from "../../../model/common/eTypeAnswer";
import { ISMT_Answer } from "../../../model/respone/cau-hoi/ISMT_Answer";
import { AnswerItem } from "./AnswerItem";
import MyEditor from "../../../components-ui/sun-editor";
import { useEffect, useState } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

interface AnswersListProps {
  control: any;
  errors: any;
  setValue: any;
  alphabet: string[];
  isChooseAnswer: boolean;
  type_answer?: eTypeAnswer;
}

export const AnswersList = ({
  control,
  errors,
  setValue,
  alphabet,
  isChooseAnswer,
  type_answer,
}: AnswersListProps) => {
  const question = useWatch({ control, name: "question" });
  const [ans, setAns] = useState([] as any[]);

  useEffect(() => {
    const answers = control._formValues?.answers ?? [];
    if (answers.length > 0) {
      setAns(answers);
    }
  }, [control]);

  return (
    <Controller
      control={control}
      name="answers"
      render={({ field }) => {
        const answers: ISMT_Answer[] = field.value ?? [];

        const handleUpdateAnswer = (
          index: number,
          updated: Partial<ISMT_Answer>
        ) => {
          const currentAnswer = answers[index];
          const isSame = Object.entries(updated).every(
            ([key, value]) => currentAnswer[key as keyof ISMT_Answer] === value
          );
          if (isSame) return;

          const newAnswers = [...answers];
          newAnswers[index] = { ...currentAnswer, ...updated };

          // Nếu là câu hỏi 1 lựa chọn thì đảm bảo chỉ một đáp án đúng
          if (
            updated.is_correct &&
            question?.type_answer === eTypeAnswer.mot_lua_chon
          ) {
            for (let i = 0; i < newAnswers.length; i++) {
              newAnswers[i].is_correct = i === index;
            }
          }

          field.onChange(newAnswers);
        };

        const handleDeleteAnswer = (index: number) => {
          const newAnswers = answers.filter((_, i) => i !== index);
          field.onChange(newAnswers);
        };

        return (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {type_answer !== eTypeAnswer.tu_luan && (
              <>
                {answers
                  .map((a, i) => ({ ...a, originalIndex: i }))
                  .sort(
                    (a, b) => (a.order_correct ?? 0) - (b.order_correct ?? 0)
                  )
                  .map((answer, sortedIndex) => (
                    <AnswerItem
                      key={answer.originalIndex}
                      index={answer.originalIndex}
                      sortedIndex={sortedIndex}
                      answer={answer}
                      isChooseAnswer={isChooseAnswer}
                      handleUpdate={handleUpdateAnswer}
                      handleDelete={handleDeleteAnswer}
                      errors={errors.answers}
                      alphabet={alphabet}
                      watchScore={question?.score ?? 0}
                      questionType={question?.type_answer}
                    />
                  ))}

                <Button
                  text="Thêm câu trả lời"
                  leadingVisual={PlusIcon}
                  size="small"
                  variant="danger"
                  onClick={() => {
                    const newAnswers = [
                      ...answers,
                      {
                        id: 0,
                        id_question: question?.id,
                        content: "",
                        is_correct: false,
                        order_correct: answers.length + 1,
                        is_fixed: false,
                        display_index: answers.length + 1,
                        note: "",
                        attach_file_link: "",
                        attach_file_name: "",
                        attach_file_type: "",
                        attach_file_data: "",
                      },
                    ];
                    field.onChange(newAnswers);
                  }}
                />
              </>
            )}

            {type_answer === 3 && (
              <>
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  <FormControl.Label>
                    <span style={{ fontWeight: "bold" }}>
                      Nội dung câu trả lời
                    </span>
                  </FormControl.Label>
                  <CKEditor
                    editor={ClassicEditor as any}
                    data={answers[0]?.content ?? ""}
                    onChange={(event: any, editor: any) => {
                      const value = editor.getData();
                      const newAnswers = [
                        {
                          id: 0,
                          id_question: question?.id,
                          content: value,
                          is_correct: false,
                          order_correct: 1,
                          is_fixed: false,
                          display_index: 1,
                          note: "",
                          attach_file_link: answers[0]?.attach_file_link ?? "",
                          attach_file_name: answers[0]?.attach_file_name ?? "",
                          attach_file_type: answers[0]?.attach_file_type ?? "",
                          attach_file_data: answers[0]?.attach_file_data ?? "",
                        },
                      ];
                      setAns(newAnswers);
                      field.onChange(newAnswers);
                    }}
                  />
                </Box>
              </>
            )}
          </Box>
        );
      }}
    />
  );
};
