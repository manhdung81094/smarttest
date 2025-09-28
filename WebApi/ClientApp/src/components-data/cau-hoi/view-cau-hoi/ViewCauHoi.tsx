import { Box, Checkbox, Radio } from "@primer/react";
import { eTypeAnswer } from "../../../model/common/eTypeAnswer";
import { ISMT_Answer } from "../../../model/respone/cau-hoi/ISMT_Answer";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";
import Text from "../../../components-ui/text";
import ViewMathContent from "../view-math-content";

interface IViewCauHoiProps {
  index: number;
  data: ISMT_Question_Answer;
  isHideAnswer?: boolean;
}

const ViewCauHoi = ({ index, data, isHideAnswer }: IViewCauHoiProps) => {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  return (
    <Box className="viewCauHoi">
      <Box
        sx={{
          fontSize: "15px",
          lineHeight: "20px",
          "& p": {
            margin: 0,
          },
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <Box>
            <Text
              text={`Câu ${
                data.question.type_answer !== eTypeAnswer.tu_luan
                  ? index
                  : "hỏi"
              }:`}
              sx={{ float: "left", mr: 1 }}
            />
            <Box className="cau_hoi" sx={{ mb: 2 }}>
              <ViewMathContent content={data.question.content} />
            </Box>
          </Box>
          {!isHideAnswer && (
            <Box
              className="tra_loi"
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              {[...data.answers]
                .sort((a, b) => a.order_correct - b.order_correct)
                .map((ans: ISMT_Answer, index: number) => {
                  return (
                    <Box sx={{ display: "flex", gap: "15px" }} key={index}>
                      {data.question.type_answer !== eTypeAnswer.tu_luan ? (
                        <>
                          {" "}
                          <Box sx={{ display: "flex", gap: "5px" }}>
                            {data.question.type_answer ===
                              eTypeAnswer.mot_lua_chon && (
                              <Box sx={{ display: "flex", gap: "5px" }}>
                                <Radio
                                  key={`r_${index}`}
                                  value=""
                                  checked={ans.is_correct}
                                  readOnly
                                />
                                <Text
                                  text={alphabet[index]}
                                  sx={{ fontWeight: "bold" }}
                                />
                              </Box>
                            )}
                            {data.question.type_answer ===
                              eTypeAnswer.nhieu_lua_chon && (
                              <Box sx={{ display: "flex", gap: "5px" }}>
                                <Checkbox
                                  key={`cb_${index}`}
                                  value=""
                                  checked={ans.is_correct}
                                  readOnly
                                />
                                <Text
                                  text={`${alphabet[index]}`}
                                  sx={{ fontWeight: "bold" }}
                                />
                              </Box>
                            )}
                            {data.question.type_answer !==
                              eTypeAnswer.mot_lua_chon &&
                              data.question.type_answer !==
                                eTypeAnswer.nhieu_lua_chon && (
                                <Box sx={{ display: "flex", gap: "5px" }}>
                                  <Text
                                    text={`${ans.order_correct.toString()}.`}
                                    sx={{ fontWeight: "bold" }}
                                  />
                                </Box>
                              )}
                          </Box>
                        </>
                      ) : (
                        <Box sx={{ display: "flex", gap: "5px" }}>
                          <Text text={"Câu trả lời :"} />
                        </Box>
                      )}
                      <ViewMathContent content={ans.content} />
                    </Box>
                  );
                })}
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default ViewCauHoi;
