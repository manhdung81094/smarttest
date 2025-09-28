import { ISMT_Answer } from "./ISMT_Answer";
import { ISMT_Question } from "./ISMT_Question";

export interface ISMT_Question_Answer {
  question: ISMT_Question;
  answers: ISMT_Answer[];
}
