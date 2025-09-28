import React, { useState } from "react";
import JSZip from "jszip";
import { XMLParser } from "fast-xml-parser";
import Modal from "../../../../components-ui/modal";
import { useAppDispatch } from "../../../../hooks/useAppDispatch";
import { rootActions } from "../../../../state/actions/rootActions";
import Upload from "../../../../components-ui/upload";
import { eReducerStatusBase } from "../../../../state/reducer-model/eReducerStatusBase";
import { Box } from "@primer/react";
import { Link } from "react-router-dom";
import Text from "../../../../components-ui/text";
import Button from "../../../../components-ui/button";
import { DownloadIcon } from "@primer/octicons-react";
import { appConst } from "../../../../AppConst";

interface Question {
  noidung: string;
  count: number;
}

const UploadFile = () => {
  const dispatch = useAppDispatch();
  const [duplicates, setDuplicates] = useState<Question[]>([]);
  const [percent, setPercent] = useState<number>(0);

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    const arrayBuffer = await file.arrayBuffer();
    const zip = await JSZip.loadAsync(arrayBuffer);

    const docXml = await zip.file("word/document.xml")?.async("text");
    if (!docXml) {
      alert("Không tìm thấy nội dung chính của file Word!");
      return;
    }

    const parser = new XMLParser({ ignoreAttributes: false });
    const jsonDoc = parser.parse(docXml);

    const body = jsonDoc["w:document"]["w:body"];
    const tables = Array.isArray(body["w:tbl"])
      ? body["w:tbl"]
      : [body["w:tbl"]];

    const allQuestions: string[] = [];

    tables.forEach((table: any) => {
      const rows = Array.isArray(table["w:tr"])
        ? table["w:tr"]
        : [table["w:tr"]];

      rows.forEach((row: any, rowIndex: number) => {
        const cells = Array.isArray(row["w:tc"]) ? row["w:tc"] : [row["w:tc"]];

        if (rowIndex > 0 && cells.length >= 3) {
          const contentCell = cells[2];
          const text = extractTextFromCell(contentCell);
          if (text.trim()) {
            allQuestions.push(text.trim());
          }
        }
      });
    });

    // Đếm số câu trùng
    const mapCount: Record<string, number> = {};
    allQuestions.forEach((q) => {
      const key = q.toLowerCase();
      mapCount[key] = (mapCount[key] || 0) + 1;
    });

    const dupList = Object.entries(mapCount)
      .filter(([_, count]) => count > 1)
      .map(([noidung, count]) => ({ noidung, count }));

    setDuplicates(dupList);

    // Tính phần trăm câu trùng
    const totalQuestions = allQuestions.length;
    const duplicateCount = dupList.reduce((sum, item) => sum + item.count, 0);
    const duplicatePercent = (duplicateCount / totalQuestions) * 100;
    setPercent(parseFloat(duplicatePercent.toFixed(2)));
  };

  const extractTextFromCell = (cell: any) => {
    let textParts: string[] = [];
    const paras = Array.isArray(cell["w:p"]) ? cell["w:p"] : [cell["w:p"]];
    paras.forEach((p) => {
      if (!p) return;
      const runs = Array.isArray(p["w:r"]) ? p["w:r"] : [p["w:r"]];
      runs.forEach((r) => {
        if (r && r["w:t"]) {
          textParts.push(r["w:t"]);
        }
      });
    });
    return textParts.join(" ").replace(/\s+/g, " ");
  };

  return (
    <Modal
      isOpen={true}
      title="Import bộ câu hỏi"
      onClose={() => {
        dispatch(rootActions.cauHoi.cauHoi.CLOSE_UPLOAD_FILE_MODAL(undefined));
      }}
      children={
        <>
          <Upload
            status={eReducerStatusBase.is_not_initialization}
            accept={{
              "application/msword": [".docx"],
            }}
            onUploadSuccess={(file: File) => {
              handleFileUpload(file);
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

          {duplicates.length > 0 && (
            <>
              <h3>Câu hỏi trùng ({percent}%)</h3>
              <ul>
                {duplicates.map((item, idx) => (
                  <li key={idx}>
                    <b>{item.noidung}</b> — xuất hiện {item.count} lần
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      }
    />
  );
};

export default UploadFile;
