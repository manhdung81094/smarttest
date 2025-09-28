import { Box } from "@primer/react";
import { Document, Page as PagePDF, pdfjs } from "react-pdf";
import Modal from "../../components-ui/modal";
import { appConst } from "../../AppConst";
// pdfjs.GlobalWorkerOptions.workerSrc = "/pdf-worker/pdf.worker.min.js";

interface ViewFileModalProps {
  link_file: string;
  name_file?: string;
  onClosed?: () => void;
}

const ViewFileModal = (props: ViewFileModalProps) => {
  return (
    <Modal
      sx={{ width: 1000, maxWidth: "90vw" }}
      isOpen={true}
      onClose={() => {
        if (props.onClosed) {
          props.onClosed();
        }
      }}
      titleComponent={props.name_file ?? ""}
    >
      <Box>
        <iframe
          src={`${appConst.FILEPATH_BASE}/${props.link_file}`}
          width="100%"
          height="800px"
        ></iframe>
        {/* <Document
          file={`${appConst.FILEPATH_BASE}/${props.link_file}`}
          // onLoadSuccess={onDocumentLoadSuccess}
        >
          <PagePDF
            pageNumber={1}
            renderTextLayer={false}
            renderAnnotationLayer={false}
            width={960}
          />
        </Document> */}
      </Box>
    </Modal>
  );
};

export default ViewFileModal;
