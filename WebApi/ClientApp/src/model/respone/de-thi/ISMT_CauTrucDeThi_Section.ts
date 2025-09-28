import { ISMT_CauTrucDe_Section_Table } from "./ISMT_CauTrucDeThi_Section_Table";

export interface ISMT_CauTrucDe_Section {
  row_number: number;
  score: number;
  so_cau_hoi: number;
  total_question: number;
  note: string;
  is_fixed: boolean;
  type_answer: number;
  data_table: ISMT_CauTrucDe_Section_Table[];
}
