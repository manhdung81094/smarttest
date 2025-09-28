import Modal from "../../../../components-ui/modal";
import { useAppDispatch } from "../../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../../hooks/useAppSelector";
import { rootActions } from "../../../../state/actions/rootActions";

const CheckDuplicateModal = () => {
  const dispatch = useAppDispatch();
  const { duplicateData } = useAppSelector((x) => x.cauHoi.cauHoi);
  console.log(duplicateData);
  return (
    <Modal
      isOpen={true}
      title="Import bộ câu hỏi"
      onClose={() => {
        dispatch(rootActions.cauHoi.cauHoi.CLOSE_DUPLICATE_MODAL(undefined));
      }}
      children={
        <>
          <h3>Câu hỏi trùng ({duplicateData.DuplicatePercentage}%)</h3>
          <ul>
            {duplicateData.Duplicates ? (
              duplicateData.Duplicates.map((item: any, idx: number) => (
                <li key={idx}>
                  <b>{item.content}</b> — xuất hiện {item.count} lần
                </li>
              ))
            ) : (
              <li>Không có câu hỏi trùng lặp nào.</li>
            )}
          </ul>
        </>
      }
    />
  );
};

export default CheckDuplicateModal;
