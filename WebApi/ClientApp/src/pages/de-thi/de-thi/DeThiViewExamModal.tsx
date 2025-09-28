import { Box, Stack, Text, Button } from "@primer/react";
import { useEffect, useRef } from "react";
import { useAppDispatch } from "../../../hooks/useAppDispatch";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { rootActions } from "../../../state/actions/rootActions";
import { eReducerStatusBase } from "../../../state/reducer-model/eReducerStatusBase";
import Modal from "../../../components-ui/modal";
import { xemDeThiApi } from "../../../api/de-thi/xemDeThiApi";
import ViewMathContent from "../../../components-data/cau-hoi/view-math-content";
import { PlaceHolder } from "../../../components-ui/place-holder";
import { useReactToPrint } from "react-to-print";

const DeThiViewExamModal = () => {
  const dispatch = useAppDispatch();
  const { isShowExamModal, examData, status, examHtmlContent } = useAppSelector(
    (x) => x.deThi.deThi
  );
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (isShowExamModal && examData?.id_de_thi) {
      dispatch(
        rootActions.deThi.deThi.VIEW_EXAM_START({
          ...examData,
          id_de_thi: examData.id_de_thi,
          is_dap_an: false,
        })
      );
    }
  }, [isShowExamModal, examData, dispatch]);

  const handleExportPdf = async (id: number) => {
    try {
      const res = await xemDeThiApi.ExportPdf({
        id_de_thi: id,
        is_dap_an: false,
      });
      // Assuming the API returns { data: ArrayBuffer, fileName: string }
      if (res && res.data) {
        handleDownload(res.data);
      }
    } catch (error) {
      // Handle error appropriately
      console.error("Export failed:", error);
    }
  };

  const handleDownload = (res: any) => {
    const { FileContents, FileDownloadName, ContentType } = res;

    // Convert Base64 to binary
    const byteCharacters = atob(FileContents);
    const byteArrays = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
      const slice = byteCharacters.slice(offset, offset + 512);
      const byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    const blob = new Blob(byteArrays, { type: ContentType });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = FileDownloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const reactToPrintFn = useReactToPrint({
    contentRef,
    documentTitle: `Đề thi`,
    ignoreGlobalStyles: true,
  });

  return (
    <Modal
      isOpen={true}
      titleComponent={
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Stack direction="horizontal" align="center">
            <div id="statusAfterSwitch-toggle-label">
              Đề thi {examData?.name}
            </div>
          </Stack>
          <Button
            onClick={
              () => reactToPrintFn()
              // handleExportPdf(examData.id)
            }
          >
            In đề thi
          </Button>
        </Box>
      }
      sx={{ width: "960px", maxWidth: "90vw" }}
      onClose={() => {
        dispatch(rootActions.deThi.deThi.CLOSE_EXAM(undefined));
      }}
    >
      <Box sx={{ p: 3 }}>
        {status === eReducerStatusBase.is_loading ? (
          <PlaceHolder line_number={10} />
        ) : (
          <Box>
            {examHtmlContent ? (
              <div ref={contentRef}>
                <ViewMathContent
                  key={examHtmlContent}
                  content={examHtmlContent}
                />
              </div>
            ) : (
              <Box sx={{ textAlign: "center", fontStyle: "italic", mt: 2 }}>
                <Text>Chưa có nội dung đề thi</Text>
              </Box>
            )}
          </Box>
        )}
      </Box>
    </Modal>
  );
};

export default DeThiViewExamModal;
