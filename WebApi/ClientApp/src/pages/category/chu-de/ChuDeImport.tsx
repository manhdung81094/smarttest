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
import { ISMT_NhomCauHoi_Vm } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi_Vm";

export interface ChuDeImportProps {
  nhomcauhoi: ISMT_NhomCauHoi_Vm;
}

const ChuDeImport = ({ nhomcauhoi }: ChuDeImportProps) => {
  const dispatch = useAppDispatch();
  const { status } = useAppSelector((x) => x.category.chuDe);
  const handleUpload = (file: File) => {
    const formData = new FormData();
    formData.append("data", file);
    formData.append("id_nhomcauhoi", nhomcauhoi.id.toString());
    dispatch(rootActions.category.chuDe.IMPORT_START(formData));
  };

  return (
    <Modal
      isOpen={true}
      title={`Import chủ đề bộ câu hỏi: ${nhomcauhoi.name}`}
      onClose={() => {
        dispatch(rootActions.category.chuDe.IMPORT_CLOSE_MODAL(undefined));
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
              to={`${appConst.FILEPATH_BASE}/FileTemp/Temp_ImportChuDe.xlsx`}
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

export default ChuDeImport;
