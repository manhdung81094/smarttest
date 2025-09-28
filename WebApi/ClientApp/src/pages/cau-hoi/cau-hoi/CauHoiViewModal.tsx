import { Box } from "@primer/react";
import ViewCauHoi from "../../../components-data/cau-hoi/view-cau-hoi";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import ModalActions from "../../../components-ui/modal/ModalActions";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { rootActions } from "../../../state/actions/rootActions";
import { ISMT_Question_Answer } from "../../../model/respone/cau-hoi/ISMT_Question_Answer";

interface ICauHoiViewModalProps {
  data?: ISMT_Question_Answer;
}

const CauHoiViewModal = (props: ICauHoiViewModalProps) => {
  const dispatch = useAppDispatch();
  return (
    <Modal
      isOpen={true}
      title="Xem chi tiết câu hỏi"
      onClose={() => {
        dispatch(rootActions.cauHoi.cauHoi.CLOSE_VIEW_MODAL(undefined));
      }}
    >
      {props.data && (
        <Box>
          <ViewCauHoi data={props.data} index={1} />
        </Box>
      )}
      {!props.data && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          Chưa có dữ liệu
        </Box>
      )}
      <ModalActions>
        <Button
          text="Đóng"
          size="small"
          onClick={() => {
            dispatch(rootActions.cauHoi.cauHoi.CLOSE_VIEW_MODAL(undefined));
          }}
        />
      </ModalActions>
    </Modal>
  );
};

export default CauHoiViewModal;
