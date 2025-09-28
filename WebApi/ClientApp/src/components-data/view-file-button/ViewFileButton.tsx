import { useState } from "react";
import Button from "../../components-ui/button";
import ViewFileModal from "./ViewFileModal";
interface ViewFileButtonProps {
  link_file: string;
  name_file: string;
}

const ViewFileButton = (props: ViewFileButtonProps) => {
  const [isOpenModal, setIsOpenModal] = useState(false);
  return (
    <div>
      <Button
        text="Xem file"
        sx={{ mr: -2 }}
        variant="invisible"
        onClick={() => {
          setIsOpenModal(true);
        }}
      />
      {isOpenModal && (
        <ViewFileModal
          name_file={props.name_file}
          link_file={props.link_file}
          onClosed={() => {
            setIsOpenModal(false);
          }}
        />
      )}
    </div>
  );
};

export default ViewFileButton;
