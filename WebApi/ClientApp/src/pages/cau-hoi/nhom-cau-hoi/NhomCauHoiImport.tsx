import { DownloadIcon } from "@primer/octicons-react";
import { Box } from "@primer/react";
import { Link } from "react-router-dom";
import { appConst } from "../../../AppConst";
import Modal from "../../../components-ui/modal";
import Text from "../../../components-ui/text";
import Upload from "../../../components-ui/upload";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { rootActions } from "../../../state/actions/rootActions";
import Button from "../../../components-ui/button";

const NhomCauHoiImport = () => {
  const dispatch = useAppDispatch();
  const { status } = useAppSelector((x) => x.cauHoi.nhomCauHoi);
  const handleUpload = (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    dispatch(rootActions.cauHoi.nhomCauHoi.IMPORT_START(formData));
  };

  return (
    <Modal
      isOpen={true}
      title="Import bộ câu hỏi"
      onClose={() => {
        dispatch(rootActions.cauHoi.nhomCauHoi.IMPORT_CLOSE_MODAL(undefined));
      }}
      children={
        <>
          <Upload
            status={status}
            accept={{
              "application/msword": [".xlsx", ".xls"],
            }}
            onUploadSuccess={(file: File) => {
              handleUpload(file);
            }}
          />
          <Box
            sx={{
              mt: 2,
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              alignItems: "center",
            }}
          >
            <Text text="Tải tệp mẫu: " />
            <Link
              target="_blank"
              to={`${appConst.FILEPATH_BASE}/FileTemp/Temp_ImportBoCauHoi.xlsx`}
              title="Tại đây"
            >
              <Button leadingVisual={DownloadIcon} />
            </Link>
          </Box>
        </>
      }
    />
  );
};

export default NhomCauHoiImport;
