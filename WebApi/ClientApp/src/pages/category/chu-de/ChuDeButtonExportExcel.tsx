import { DownloadIcon } from "@primer/octicons-react";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import Button from "../../../components-ui/button";
import { useMucTriNang } from "../../../hooks/useMucTriNang";
import { useAppSelector } from "../../../hooks/useAppSelector";
import {
  ISMT_ChuDe,
  ISMT_ChuDe_Vm,
} from "../../../model/respone/category/ISMT_ChuDe";
import { IMucTriNang } from "../../../model/respone/category/IMucTriNang";

const ChuDeButtonExportExcel = () => {
  const { mucTriNangs } = useMucTriNang();
  const { chuDes } = useAppSelector((x) => x.category.chuDe);

  const dataExportExcel: ISMT_ChuDe_Vm[] = chuDes.map((item) => {
    const mucdo_summary_obj = "".split(",").reduce((acc, g) => {
      const [idStr, countStr] = g.split("_");
      const id = +idStr || 0;
      const count = +countStr || 0;
      if (id > 0) {
        if (!acc[id]) {
          acc[id] = 0;
        }
        acc[id] += count;
      }
      return acc;
    }, {} as Record<number, number>);

    const base: any = {
      ten_chu_de: item.name,
      ghi_chu: item.note ?? "",
      trang_thai: item.status ? "Kích hoạt" : "Vô hiệu",
    };

    mucTriNangs.forEach((mtn) => {
      base[`muc_do_${mtn.id}`] = mucdo_summary_obj[mtn.id] ?? 0;
    });

    return base;
  });

  const generateHeaders = (mucTriNangs: IMucTriNang[]) => {
    // const mucDoHeaders = mucTriNangs.map((item) => ({
    //   header: item.name,
    //   key: `muc_do_${item.id}`,
    //   width: 15,
    //   font: { name: "Times New Roman", size: 13 },
    // }));

    return [
      { header: "Tên chủ đề", key: "ten_chu_de", width: 40 },
      { header: "Ghi chú", key: "ghi_chu", width: 40 },
      { header: "Trạng thái", key: "trang_thai", width: 20 },
      // ...mucDoHeaders,
    ];
  };

  const applyHeaderStyles = (worksheet: ExcelJS.Worksheet, headers: any[]) => {
    const headerRow = worksheet.getRow(6);
    headerRow.eachCell((cell, colNumber) => {
      cell.font = { bold: true, name: "Times New Roman", size: 13 };
      cell.border = {
        top: { style: "thin" },
        bottom: { style: "thin" },
        left: { style: "thin" },
        right: { style: "thin" },
      };

      const headerKey = headers[colNumber - 1]?.key;
      cell.alignment = {
        horizontal: headerKey === "ten_chu_de" ? "left" : "center",
        vertical: "middle",
        wrapText: true,
      };
    });
  };

  const applyBodyStyles = (worksheet: ExcelJS.Worksheet, headers: any[]) => {
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber <= 6) return;

      row.eachCell((cell, colNumber) => {
        const key = headers[colNumber - 1]?.key;

        cell.alignment = {
          horizontal: ["ten_chu_de", "ghi_chu", "trang_thai"].includes(key)
            ? "left"
            : "center",
          vertical: "middle",
          wrapText: true,
          indent: ["ten_chu_de", "ghi_chu", "trang_thai"].includes(key) ? 1 : 0,
        };

        cell.font = { name: "Times New Roman", size: 13 };
        cell.border = {
          top: { style: "thin" },
          bottom: { style: "thin" },
          left: { style: "thin" },
          right: { style: "thin" },
        };
      });
    });
  };

  const exportToExcel = async (
    data: ISMT_ChuDe[],
    mucTriNangs: IMucTriNang[]
  ) => {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Danh sách chủ đề");

    const headers = generateHeaders(mucTriNangs);

    worksheet.getCell("B1").value = "BỘ TÀI CHÍNH";
    worksheet.getCell("B1").alignment = {
      horizontal: "center",
      vertical: "middle",
    };
    worksheet.getCell("B1").font = {
      bold: true,
      size: 13,
      name: "Times New Roman",
    };

    worksheet.getCell("B2").value = "HỌC VIỆN TÀI CHÍNH";
    worksheet.getCell("B2").alignment = {
      horizontal: "center",
      vertical: "middle",
    };
    worksheet.getCell("B2").font = {
      bold: true,
      size: 13,
      name: "Times New Roman",
    };

    worksheet.mergeCells("A4", "C4");
    worksheet.getCell("A4").value = "DANH SÁCH CHỦ ĐỀ";
    worksheet.getCell("A4").alignment = {
      horizontal: "center",
      vertical: "middle",
    };
    worksheet.getCell("A4").font = {
      bold: true,
      size: 13,
      name: "Times New Roman",
    };

    // Dòng trống và dòng tiêu đề
    worksheet.addRow({});
    worksheet.addRow(headers.map((h) => h.header));

    // Thiết lập cột
    worksheet.columns = headers.map((h) => ({ key: h.key, width: h.width }));

    // Thêm dữ liệu
    data.forEach((item) => worksheet.addRow(item));

    // In đậm các dòng đầu
    for (let i = 1; i <= 6; i++) {
      worksheet.getRow(i).eachCell((cell) => {
        cell.font = {
          ...cell.font,
          bold: true,
          name: "Times New Roman",
          size: 13,
        };
        cell.alignment = {
          horizontal: "center",
          vertical: "middle",
          wrapText: true,
        };
      });
    }

    // Áp dụng style
    applyHeaderStyles(worksheet, headers);
    applyBodyStyles(worksheet, headers);

    // Xuất file
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
    });
    saveAs(blob, "Danh_sach_chu_de.xlsx");
  };

  return (
    <Button
      variant="default"
      size="small"
      text="Xuất"
      leadingVisual={DownloadIcon}
      onClick={() => exportToExcel(dataExportExcel, mucTriNangs)}
    />
  );
};

export default ChuDeButtonExportExcel;
