export interface ISMT_Question {
  id: number;
  parent_id: number;
  code: string;
  content: string;
  score: number;
  id_mon: number;
  id_chude: number;
  status: number;
  id_nhomcauhoi: number;
  type_answer: number;
  is_mix_answer: boolean;
  is_group_question: boolean;
  id_muc_tri_nang: number;
  attach_file_link: string;
  attach_file_name: string;
  attach_file_type: string;
  id_muc_do_nhan_thuc: number;
}
