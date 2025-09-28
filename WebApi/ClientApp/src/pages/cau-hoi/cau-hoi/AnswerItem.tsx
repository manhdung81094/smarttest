import { Box, Checkbox, FormControl, Radio } from "@primer/react";
import { useState } from "react";
import Button from "../../../components-ui/button";
import MyEditor from "../../../components-ui/sun-editor";
import Text from "../../../components-ui/text";
import TextInput from "../../../components-ui/text-input";
import { eTypeAnswer } from "../../../model/common/eTypeAnswer";
import { ISMT_Answer } from "../../../model/respone/cau-hoi/ISMT_Answer";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

interface AnswerItemProps {
  index: number;
  sortedIndex: number;
  answer: ISMT_Answer & { originalIndex: number };
  isChooseAnswer: boolean;
  handleUpdate: (index: number, updated: Partial<ISMT_Answer>) => void;
  handleDelete: (index: number) => void;
  errors: any;
  alphabet: string[];
  watchScore: number;
  questionType: eTypeAnswer;
}

export const AnswerItem = ({
  index,
  sortedIndex,
  answer,
  isChooseAnswer,
  handleUpdate,
  handleDelete,
  errors,
  alphabet,
  watchScore,
  questionType,
}: AnswerItemProps) => {
  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: 2,
          mb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          {isChooseAnswer && (
            <Box sx={{ display: "flex", gap: 4, alignItems: "center" }}>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Text
                  sx={{ fontWeight: "bold" }}
                  text={alphabet[sortedIndex] ?? `#${sortedIndex + 1}`}
                />
                {questionType === eTypeAnswer.mot_lua_chon ? (
                  <Radio
                    value={alphabet[sortedIndex] ?? ""}
                    name="single-choice-correct"
                    checked={answer.is_correct}
                    onChange={() => handleUpdate(index, { is_correct: true })}
                  />
                ) : (
                  <Checkbox
                    checked={answer.is_correct}
                    onChange={(e) =>
                      handleUpdate(index, { is_correct: e.target.checked })
                    }
                  />
                )}
              </Box>
              <Box sx={{ display: "flex", gap: 2 }}>
                <Text sx={{ fontWeight: "bold" }} text="Cố định" />
                <Checkbox
                  checked={answer.is_fixed}
                  onChange={(e) =>
                    handleUpdate(index, { is_fixed: e.target.checked })
                  }
                />
              </Box>
            </Box>
          )}
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Text sx={{ fontWeight: "bold" }} text="Điểm" />
          <TextInput
            type="number"
            value={
              isChooseAnswer && answer.is_correct
                ? watchScore
                : answer.score ?? 0
            }
            disabled={isChooseAnswer}
            sx={{ width: "80px" }}
            onChange={(e) => {
              const value = parseInt(e.target.value);
              handleUpdate(index, { score: isNaN(value) ? 0 : value });
            }}
          />
          <Text sx={{ fontWeight: "bold" }} text="Thứ tự" />
          <TextInput
            type="number"
            value={answer.order_correct ?? 0}
            sx={{ width: "80px" }}
            onChange={(e) => {
              const value = parseInt(e.target.value);
              handleUpdate(index, { order_correct: isNaN(value) ? 0 : value });
            }}
          />
          <Button
            text="Xoá"
            size="small"
            variant="danger"
            onClick={() => handleDelete(index)}
          />
        </Box>
      </Box>
      <CKEditor
        editor={ClassicEditor as any}
        data={answer.content}
        onChange={(event: any, editor: any) => {
          const value = editor.getData();
          handleUpdate(index, { content: value });
        }}
      />
      {errors?.[index]?.content && (
        <FormControl.Validation variant="error" sx={{ mt: 1 }}>
          {errors[index].content.message}
        </FormControl.Validation>
      )}
    </Box>
  );
};
