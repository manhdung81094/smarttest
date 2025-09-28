import { Box } from "@primer/react";
import { useEffect, useMemo } from "react";
import ComboboxChuDe from "../../../components-data/chu-de/combobox-chude";
import ComboboxMucTriNang from "../../../components-data/muc-tri-nang/combobox-muctrinang";
import Button from "../../../components-ui/button";
import Modal from "../../../components-ui/modal";
import Upload from "../../../components-ui/upload";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMonHoc } from "../../../hooks/useMonHoc";
import { ISMT_NhomCauHoi } from "../../../model/respone/cau-hoi/ISMT_NhomCauHoi";
import { rootActions } from "../../../state/actions/rootActions";
import { NotifyHelper } from "../../../helpers/toast";
import ComboboxTypeAnswer from "../../../components-data/combobox-typeanswer";
import ProcessModal from "../../../components-data/process-modal";
import { v4 as uuidv4 } from "uuid";
import { IProcessRequest } from "../../../model/request/IProcessRequest";
import { Link } from "react-router-dom";
import { DownloadIcon } from "@primer/octicons-react";
import Text from "../../../components-ui/text";
import { appConst } from "../../../AppConst";

interface IImportWordProp {
  id_chude: number;
  id_muc_tri_nang: number;
  nhomcauhoi: ISMT_NhomCauHoi;
}

const ImportWord = (props: IImportWordProp) => {
  const dispatch = useAppDispatch();
  const { monHocDictionary } = useMonHoc();
  const { status, requestImport, processId, isShowProcessing } = useAppSelector(
    (x) => x.cauHoi.cauHoi
  );
  const handleUpload = (file: File) => {
    if (
      !requestImport.id_chude ||
      !requestImport.id_muc_tri_nang ||
      !requestImport.id_nhomcauhoi ||
      !requestImport.type_answer
    ) {
      NotifyHelper.Error("Cần chọn đủ thông tin trước khi import");
      return false;
    }
    const formData = new FormData();
    formData.append("data", file);
    formData.append("id_chude", requestImport.id_chude.toString());
    formData.append(
      "id_muc_tri_nang",
      requestImport.id_muc_tri_nang.toString()
    );
    formData.append("id_nhomcauhoi", requestImport.id_nhomcauhoi.toString());
    formData.append("id_mon", requestImport.id_mon.toString());
    formData.append("type_answer", requestImport.type_answer.toString());
    // debugger;
    const process_id = uuidv4();
    dispatch(
      rootActions.cauHoi.cauHoi.IMPORT_WORD_START({
        payload: formData,
        process_id,
      } as IProcessRequest<FormData>)
    );
  };

  useEffect(() => {
    dispatch(
      rootActions.cauHoi.cauHoi.IMPORT_WORD_CHANGE_REQUEST({
        id_chude: props.id_chude,
        id_muc_tri_nang: props.id_muc_tri_nang,
        id_nhomcauhoi: props.nhomcauhoi.id,
        id_mon: props.nhomcauhoi.id_mon,
      })
    );
  }, []);

  const mon_hoc = useMemo(() => {
    return monHocDictionary[requestImport.id_mon];
  }, [requestImport.id_mon]);

  return (
    <Modal
      isOpen={true}
      title="Import câu hỏi"
      onClose={() => {
        dispatch(rootActions.cauHoi.cauHoi.CLOSE_UPLOAD_MODAL(undefined));
      }}
      children={
        <>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 2,
              mb: 3,
            }}
          >
            <Box>
              <Button
                text={mon_hoc ? `${mon_hoc.ky_hieu} - ${mon_hoc.ten_mon}` : ""}
                block
                size="medium"
                variant="invisible"
              />
            </Box>
            <Box>
              <Button
                text={props.nhomcauhoi.name}
                block
                variant="invisible"
                size="medium"
              />
            </Box>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <ComboboxTypeAnswer
                value={requestImport.type_answer}
                block
                onValueChanged={(value: number) => {
                  dispatch(
                    rootActions.cauHoi.cauHoi.IMPORT_WORD_CHANGE_REQUEST({
                      type_answer: value,
                    })
                  );
                }}
              />
            </Box>
            <Box>
              <ComboboxMucTriNang
                value={requestImport.id_muc_tri_nang}
                block
                onValueChanged={(value: number) => {
                  dispatch(
                    rootActions.cauHoi.cauHoi.IMPORT_WORD_CHANGE_REQUEST({
                      id_muc_tri_nang: value,
                    })
                  );
                }}
              />
            </Box>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gridColumn: "span 2",
              }}
            >
              <ComboboxChuDe
                id_nhomcauhoi={requestImport.id_nhomcauhoi}
                value={requestImport.id_chude}
                block
                onValueChanged={(value: number) => {
                  dispatch(
                    rootActions.cauHoi.cauHoi.IMPORT_WORD_CHANGE_REQUEST({
                      id_chude: value,
                    })
                  );
                }}
              />
            </Box>
          </Box>
          <Upload
            status={status}
            accept={{
              "application/msword": [".docx"],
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
              to={`${appConst.FILEPATH_BASE}/FileTemp/Temp_ImportCauHoi.docx`}
              title="Tại đây"
            >
              <Button leadingVisual={DownloadIcon} />
            </Link>
          </Box>
          {processId && isShowProcessing && (
            <ProcessModal
              process_id={processId}
              onClose={() => {
                dispatch(
                  rootActions.cauHoi.cauHoi.IMPORT_WORD_CLOSE_PROCESSING_MODAL(
                    undefined
                  )
                );
              }}
            />
          )}
        </>
      }
    />
  );
};

export default ImportWord;
