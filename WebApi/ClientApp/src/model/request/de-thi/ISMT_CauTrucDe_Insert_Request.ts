import { ISMT_CauTrucDeThi } from "../../respone/de-thi/ISMT_CauTrucDeThi";
import { ISMT_CauTrucDe_Section } from "../../respone/de-thi/ISMT_CauTrucDeThi_Section";

export interface ISMT_CauTrucDe_Insert_Request {
  cauTrucDe: ISMT_CauTrucDeThi;
  section: ISMT_CauTrucDe_Section[];
}
