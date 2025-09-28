using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using ClosedXML.Excel;
using Contract.Service;
using Contract.Service.DeThi;
using DocumentFormat.OpenXml.Spreadsheet;
using Microsoft.AspNetCore.Mvc;
using Model.Common;
using Model.Request.DeThi;
using Model.Table;

namespace WebApi.Controllers.DeThi
{
    [Route("api/cau-truc-de-thi")]
    [ApiController]
    //[MustLogged]
    public class CauTrucDeThiController : BaseController
    {
        private ICauTrucDeThiService _cauTrucDeThiService;
        private ICauTrucDeThanhPhanService _cauTrucDeThanhPhanService;
        private ICauTrucDeThanhPhanSubService _cauTrucDeThanhPhanSubService;
        public CauTrucDeThiController(IServiceWrapper serviceWrapper) : base(serviceWrapper)
        {
            this._cauTrucDeThiService = _serviceWrapper.DeThi.CauTrucDeThi;
            this._cauTrucDeThanhPhanService = _serviceWrapper.DeThi.CauTrucDeThanhPhan;
            this._cauTrucDeThanhPhanSubService = _serviceWrapper.DeThi.CauTrucDeThanhPhanSub;
        }
        [HttpGet]
        public async Task<ContentResult> SelectAllAsync()
        {
            var list = await _cauTrucDeThiService.SelectAllAsync();
            return this.OK(list);
        }

        [HttpGet, Route("select")]
        public async Task<ContentResult> Select()
        {
            var list = await _cauTrucDeThiService.Select();
            return this.OK(list);
        }

        [HttpGet, Route("select-all-vm")]
        public async Task<ContentResult> SelectAllVmAsync()
        {
            var list = await _cauTrucDeThiService.SelectAllVmAsync();
            return this.OK(list);
        }

        [HttpGet("section-by-id/{id}")]
        public async Task<ContentResult> GetSectionById([FromRoute] int id)
        {
            // Get all ThanhPhan (sections) for the given CauTrucDe id
            var thanhPhanList = await _cauTrucDeThanhPhanService.SelectByIdCauTrucDe(id);
            if (thanhPhanList == null || !thanhPhanList.Any())
                return this.BadRequest("No section found");

            var result = new List<SMT_CauTrucDe_Section>();

            foreach (var tp in thanhPhanList)
            {
                // Get all sub items for this section
                var subList = await _cauTrucDeThanhPhanSubService.SelectByIdCauTrucDeThanhPhan(tp.id);

                // Map subList to List<SMT_CauTrucDe_SectionTable>
                List<SMT_CauTrucDe_SectionTable> dataTable = subList.Select(sub => new SMT_CauTrucDe_SectionTable
                {
                    id_chude = sub.id_chude,
                    ten_chude = sub.ten_chude,
                    id_nhomcauhoi = sub.id_nhomcauhoi,
                    id_mucdo = sub.id_mucdo,
                    muc_tri_nang_name = sub.ten_muc_tri_nang,
                    so_cau = sub.so_cau,
                    tong_so_cau = sub.total_question,
                    order = sub.order
                }).ToList();

                // Map ThanhPhan to Section
                var section = new SMT_CauTrucDe_Section
                {
                    row_number = tp.order,
                    score = (int)tp.coefficient,
                    so_cau_hoi = tp.so_cau_hoi,
                    total_question = tp.total_question,
                    note = tp.note,
                    is_fixed = tp.is_fixed,
                    type_answer = tp.type_answer,
                    data_table = dataTable
                };

                result.Add(section);
            }

            // If you want to return a single section, return result.FirstOrDefault()
            // If you want to return all, return the list
            return this.OK(result);
        }

        [HttpPost]
        public async Task<ContentResult> InsertAsync([FromBody] SMT_CauTrucDe_Request body)
        {
            var cauTrucDe = body.cauTrucDe;
            cauTrucDe.SetInsertInfo(this.GetUserId());
            cauTrucDe.id = await _cauTrucDeThiService.InsertAsync(cauTrucDe);
            if (cauTrucDe.id <= 0) return this.BadRequest();
            if (body.section != null && body.section.Any())
            {
                var section = body.section;
                SMT_CauTrucDe_ThanhPhan cauTrucDeThanhPhan = new SMT_CauTrucDe_ThanhPhan();
                SMT_CauTrucDe_ThanhPhan_Sub cauTrucDeThanhPhanSub = new SMT_CauTrucDe_ThanhPhan_Sub();

                foreach (var s in section)
                {
                    cauTrucDeThanhPhan.id_cautrucde = cauTrucDe.id;
                    cauTrucDeThanhPhan.note = s.note;
                    cauTrucDeThanhPhan.type_answer = s.type_answer;
                    cauTrucDeThanhPhan.order = s.row_number;
                    cauTrucDeThanhPhan.coefficient = decimal.Parse(s.score.ToString());
                    cauTrucDeThanhPhan.is_fixed = s.is_fixed;
                    cauTrucDeThanhPhan.so_cau_hoi = s.so_cau_hoi;
                    cauTrucDeThanhPhan.total_question = s.total_question;
                    cauTrucDeThanhPhan.SetInsertInfo(this.GetUserId());
                    cauTrucDeThanhPhan.id = await _cauTrucDeThanhPhanService.InsertAsync(cauTrucDeThanhPhan);
                    if (cauTrucDeThanhPhan.id <= 0) return this.BadRequest();

                    foreach (var d in s.data_table)
                    {
                        cauTrucDeThanhPhanSub.SetInsertInfo(this.GetUserId());
                        cauTrucDeThanhPhanSub.id_cautrucde_thanhphan = cauTrucDeThanhPhan.id;
                        cauTrucDeThanhPhanSub.id_nhomcauhoi = d.id_nhomcauhoi;
                        cauTrucDeThanhPhanSub.id_chude = d.id_chude;
                        cauTrucDeThanhPhanSub.id_mucdo = d.id_mucdo;
                        cauTrucDeThanhPhanSub.so_cau = d.so_cau;
                        cauTrucDeThanhPhanSub.ten_chude = d.ten_chude;
                        cauTrucDeThanhPhanSub.ten_muc_tri_nang = d.muc_tri_nang_name;
                        cauTrucDeThanhPhanSub.total_question = d.tong_so_cau;
                        cauTrucDeThanhPhanSub.order = d.order;
                        cauTrucDeThanhPhanSub.id = await _cauTrucDeThanhPhanSubService.InsertAsync(cauTrucDeThanhPhanSub);
                        if (cauTrucDeThanhPhanSub.id <= 0) return this.BadRequest();
                    }
                }
            }
            return cauTrucDe.id > 0 ? this.OK(cauTrucDe.id) : this.BadRequest();
        }

        [HttpPut]
        public async Task<ContentResult> UpdateAsync([FromBody] SMT_CauTrucDe_Request body)
        {
            var cauTrucDe = body.cauTrucDe;
            cauTrucDe.SetUpdateInfo(this.GetUserId());
            if (cauTrucDe == null) return this.BadRequest();
            var isUpdated = await _cauTrucDeThiService.UpdateAsync(cauTrucDe);
            SMT_CauTrucDe_ThanhPhan cauTrucDeThanhPhan = new SMT_CauTrucDe_ThanhPhan();
            SMT_CauTrucDe_ThanhPhan_Sub cauTrucDeThanhPhanSub = new SMT_CauTrucDe_ThanhPhan_Sub();

            var temp = await _cauTrucDeThanhPhanService.SelectByIdCauTrucDe(cauTrucDe.id);
            foreach (var c in temp)
            {
                await _cauTrucDeThanhPhanSubService.DeleteByIdCauTrucDeThanhPhan(c.id);
            }
            await _cauTrucDeThanhPhanService.DeleteByIdCauTrucDe(cauTrucDe.id);

            foreach (var s in body.section)
            {
                cauTrucDeThanhPhan.id_cautrucde = cauTrucDe.id;
                cauTrucDeThanhPhan.note = s.note;
                cauTrucDeThanhPhan.type_answer = s.type_answer;
                cauTrucDeThanhPhan.order = s.row_number;
                cauTrucDeThanhPhan.coefficient = decimal.Parse(s.score.ToString());
                cauTrucDeThanhPhan.is_fixed = s.is_fixed;
                cauTrucDeThanhPhan.so_cau_hoi = s.so_cau_hoi;
                cauTrucDeThanhPhan.total_question = s.total_question;
                cauTrucDeThanhPhan.SetInsertInfo(this.GetUserId());
                cauTrucDeThanhPhan.id = await _cauTrucDeThanhPhanService.InsertAsync(cauTrucDeThanhPhan);
                if (cauTrucDeThanhPhan.id <= 0) return this.BadRequest();

                foreach (var d in s.data_table)
                {
                    cauTrucDeThanhPhanSub.SetInsertInfo(this.GetUserId());
                    cauTrucDeThanhPhanSub.id_cautrucde_thanhphan = cauTrucDeThanhPhan.id;
                    cauTrucDeThanhPhanSub.id_nhomcauhoi = d.id_nhomcauhoi;
                    cauTrucDeThanhPhanSub.id_chude = d.id_chude;
                    cauTrucDeThanhPhanSub.id_mucdo = d.id_mucdo;
                    cauTrucDeThanhPhanSub.so_cau = d.so_cau;
                    cauTrucDeThanhPhanSub.ten_chude = d.ten_chude;
                    cauTrucDeThanhPhanSub.ten_muc_tri_nang = d.muc_tri_nang_name;
                    cauTrucDeThanhPhanSub.total_question = d.tong_so_cau;
                    cauTrucDeThanhPhanSub.order = d.order;
                    cauTrucDeThanhPhanSub.id = await _cauTrucDeThanhPhanSubService.InsertAsync(cauTrucDeThanhPhanSub);
                    if (cauTrucDeThanhPhanSub.id <= 0) return this.BadRequest();
                }
            }
            return isUpdated ? this.OK(body) : this.BadRequest();
        }

        [HttpDelete("{id}")]
        public async Task<ContentResult> DeleteAsync([FromRoute] int id)
        {
            var obj = await _cauTrucDeThiService.SelectByIdAsync(id);
            if (obj == null) return this.BadRequest("Dữ liệu không hợp lệ");
            var isDeleted = await _cauTrucDeThiService.DeleteAsync(id);
            return isDeleted ? this.OK(obj) : this.BadRequest();
        }

        [HttpPost("export-excel")]
        public async Task<IActionResult> ExportToXlsxAsync()
        {
            try
            {
                var list = await _cauTrucDeThiService.Select();
                if (list == null || !list.Any())
                    return BadRequest("Không có dữ liệu để xuất");

                using var workbook = new XLWorkbook();
                var worksheet = workbook.Worksheets.Add("CauTrucDeThi");

                // Add title
                worksheet.Cell("A1").Value = "DANH SÁCH CẤU TRÚC ĐỀ THI";
                var titleRange = worksheet.Range("A1:G1");
                titleRange.Merge();
                titleRange.Style.Font.Bold = true;
                titleRange.Style.Font.FontSize = 14;
                titleRange.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;
                titleRange.Style.Fill.BackgroundColor = XLColor.LightBlue;

                // Add export date
                worksheet.Cell("A2").Value = $"Ngày xuất: {DateTime.Now:dd/MM/yyyy HH:mm}";
                var dateRange = worksheet.Range("A2:G2");
                dateRange.Merge();
                dateRange.Style.Font.Italic = true;
                dateRange.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Right;

                // Add headers (now starting from row 4)
                worksheet.Cell(4, 1).Value = "Tên";
                worksheet.Cell(4, 2).Value = "Số câu hỏi";
                worksheet.Cell(4, 3).Value = "Kiểu hiển thị";
                worksheet.Cell(4, 4).Value = "Thời gian";
                worksheet.Cell(4, 5).Value = "Ngân hàng câu hỏi";
                worksheet.Cell(4, 6).Value = "Dùng tài liệu khi thi";
                worksheet.Cell(4, 7).Value = "Trạng thái";

                // Style the header row
                var headerRow = worksheet.Row(4);
                headerRow.Style.Font.Bold = true;
                headerRow.Style.Fill.BackgroundColor = XLColor.LightGray;
                headerRow.Style.Alignment.Horizontal = XLAlignmentHorizontalValues.Center;

                // Add data (starting from row 5)
                int row = 5;
                foreach (var item in list)
                {
                    string kieuHienThi = "";
                    switch (item.id_kieuhienthi)
                    {
                        case 1:
                            kieuHienThi = "Toàn bộ đề";
                            break;
                        case 2:
                            kieuHienThi = "Hiển thị từng phần";
                            break;
                        case 3:
                            kieuHienThi = "Hiển thị từng câu";
                            break;
                        case 4:
                            kieuHienThi = "Thời gian cho phần";
                            break;
                        case 5:
                            kieuHienThi = "Thời gian cho từng câu";
                            break;
                        case 6:
                            kieuHienThi = "Thời gian cho cả đề - mỗi câu hỏi có thời gian tối đa";
                            break;
                        default:
                            break;
                    }

                    worksheet.Cell(row, 1).Value = item.name;
                    worksheet.Cell(row, 2).Value = item.so_cau_hoi;
                    worksheet.Cell(row, 3).Value = kieuHienThi;
                    worksheet.Cell(row, 4).Value = item.duration;
                    worksheet.Cell(row, 5).Value = item.ten_ngan_hang_cau_hoi;
                    worksheet.Cell(row, 6).Value = item.is_dungtailieu ? "Cho phép sử dụng tài liệu" : "Không được phép";
                    worksheet.Cell(row, 7).Value = item.status ? "Hoạt động" : "Không hoạt động";
                    row++;
                }

                // Style data rows
                var dataRange = worksheet.Range(5, 1, row - 1, 7);
                dataRange.Style.Alignment.Vertical = XLAlignmentVerticalValues.Center;

                // Auto-fit columns
                worksheet.Columns().AdjustToContents();

                // Add borders to all content
                var fullRange = worksheet.Range(1, 1, row - 1, 7);
                fullRange.Style.Border.OutsideBorder = XLBorderStyleValues.Medium;
                fullRange.Style.Border.InsideBorder = XLBorderStyleValues.Thin;

                // Generate Excel file
                using var stream = new MemoryStream();
                workbook.SaveAs(stream);
                stream.Position = 0;

                var fileName = $"CauTrucDeThi_{DateTime.Now:yyyyMMddHHmmss}.xlsx";
                return this.OK(File(
                    stream.ToArray(),
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                    fileName
                ));

            }
            catch (Exception ex)
            {
                return BadRequest($"Lỗi xuất Excel: {ex.Message}");
            }
        }

        [HttpPut, Route("delete-multiple")]
        public async Task<ContentResult> DeleteMultipleAsync([FromBody] List<int> ids)
        {
            if (ids.Count() <= 0)
            {
                return this.BadRequest("Chưa chọn bản ghi cần xóa");
            }
            var tasks = ids.Select(g => _cauTrucDeThiService.DeleteAsync(g)).ToList();
            var result = await Task.WhenAll(tasks);
            return this.OK(result);
        }

    }
}
