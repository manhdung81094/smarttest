import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import Button from "../../../components-ui/button";
import { DownloadIcon } from "@primer/octicons-react";
import { useAppSelector } from "../../../hooks/useAppSelector";
import { useMemo } from "react";

interface INhomCauHoiExport {
  ma_nhom_cau_hoi: string;
  ten_nhom_cau_hoi: string;
  mon_hoc: string;
  nguoi_tao: string;
  chu_de: string;
  is_active: string;
  [key: string]: string | number;
}

const TITLE_ROWS = {
  BO_TAI_CHINH: 1,
  HOC_VIEN_TAI_CHINH: 2,
  TITLE: 4,
  HEADER: 6,
};

// Component
const NhomCauHoiButtonExportExcel = () => {
  const { nhomCauHois } = useAppSelector((x) => x.cauHoi.nhomCauHoi);

  const data: INhomCauHoiExport[] = useMemo(() => {
    return nhomCauHois.map((item) => {
      const base: INhomCauHoiExport = {
        ma_nhom_cau_hoi: item.code,
        ten_nhom_cau_hoi: item.name,
        mon_hoc: item.ten_mon,
        nguoi_tao: item.ho_ten,
        chu_de: "",
        is_active: item.status ? "Kích hoạt" : "Vô hiệu",
      };

      return base;
    });
  }, [nhomCauHois]);

  const exportToExcel = async () => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Danh sách bộ câu hỏi");

    const headers = [
      { header: "Mã", key: "ma_nhom_cau_hoi", width: 25 },
      { header: "Tên", key: "ten_nhom_cau_hoi", width: 40 },
      { header: "Môn học", key: "mon_hoc", width: 50 },
      { header: "Người tạo", key: "nguoi_tao", width: 15 },
      { header: "Trạng thái", key: "is_active", width: 15 },
      // { header: "Chủ đề", key: "chu_de", width: 15 },
    ];

    // Header thông tin
    worksheet.getCell("B1").value = "BỘ TÀI CHÍNH";
    worksheet.getCell("B2").value = "HỌC VIỆN TÀI CHÍNH";
    ["B1", "B2"].forEach((cell) => {
      worksheet.getCell(cell).alignment = {
        horizontal: "center",
        vertical: "middle",
      };
      worksheet.getCell(cell).font = {
        bold: true,
        name: "Times New Roman",
        size: 13,
      };
    });

    // Title
    worksheet.mergeCells("A4", "E4");
    const titleCell = worksheet.getCell("A4");
    titleCell.value = "DANH SÁCH BỘ CÂU HỎI";
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    titleCell.font = { bold: true, name: "Times New Roman", size: 13 };

    worksheet.addRow({});
    worksheet.addRow(headers.map((h) => h.header));
    worksheet.columns = headers.map((h) => ({
      key: h.key,
      width: h.width,
    }));

    // Thêm dữ liệu
    data.forEach((item) => worksheet.addRow(item));

    // Style tiêu đề (dòng 1-6)
    for (let i = 1; i <= 6; i++) {
      worksheet.getRow(i).eachCell((cell) => {
        cell.font = {
          ...cell.font,
          bold: true,
          name: "Times New Roman",
          size: 13,
        };
      });
    }

    // Bỏ border cho các dòng giới thiệu
    [
      TITLE_ROWS.BO_TAI_CHINH,
      TITLE_ROWS.HOC_VIEN_TAI_CHINH,
      TITLE_ROWS.TITLE,
    ].forEach((rowIdx) => {
      worksheet.getRow(rowIdx).eachCell((cell) => {
        cell.border = {};
      });
    });

    // Style dòng header
    worksheet.getRow(TITLE_ROWS.HEADER).eachCell((cell, colNumber) => {
      const headerKey = headers[colNumber - 1]?.key;
      const isTextLeftAlign = [
        "ten_nhom_cau_hoi",
        "mon_hoc",
        "ma_nhom_cau_hoi",
        "nguoi_tao",
      ].includes(headerKey || "");

      cell.alignment = {
        horizontal: "center",
        vertical: "middle",
        wrapText: true,
      };
      cell.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
        left: { style: "thin" },
        right: { style: "thin" },
      };
    });

    // Style body
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber <= 6) return;

      row.eachCell((cell, colNumber) => {
        const headerKey = headers[colNumber - 1]?.key;
        const isLeftAlignField = [
          "ten_nhom_cau_hoi",
          "mon_hoc",
          "ma_nhom_cau_hoi",
          "nguoi_tao",
        ].includes(headerKey || "");

        cell.alignment = {
          horizontal: isLeftAlignField ? "left" : "center",
          vertical: "middle",
          wrapText: true,
          indent: isLeftAlignField ? 1 : 0,
        };
        cell.font = { name: "Times New Roman" };
        cell.border = {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });

    // Export file
    const excelBuffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    saveAs(blob, "Bo_cau_hoi.xlsx");
  };

  return (
    <Button
      variant="default"
      leadingVisual={DownloadIcon}
      size="small"
      onClick={exportToExcel}
      text="Export"
    />
  );
};

export default NhomCauHoiButtonExportExcel;
