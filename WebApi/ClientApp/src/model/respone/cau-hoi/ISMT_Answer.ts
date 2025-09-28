export interface ISMT_Answer {
  id: number;
  id_question: number;
  content: string;
  is_correct: boolean;
  order_correct: number;
  is_fixed: boolean;
  display_index: number;
  score: number;
  note: string;
  attach_file_link: string;
  attach_file_name: string;
  attach_file_type: string;
  attach_file_data?: string;
}
