using System.Data;
using Contract.Repository.CauHoi;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Table;
using Service.Base;
using ExcelDataReader;
using DocumentFormat.OpenXml.Office2010.CustomUI;
using DocumentFormat.OpenXml.EMMA;

namespace Service.CauHoi
{
    public class NhomCauHoiService : CRUDService<SMT_NhomCauHoi>, INhomCauHoiService
    {
        public NhomCauHoiService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.CauHoi.NhomCauHoi;
        }

        public Task<int> CheckDuplicate(int id_mon, string code, int id)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi.CheckDuplicate(id_mon, code, id);
        }

        public async Task<FunctionResult<bool>> ImportAsync(IFormFile data)
        {
            try
            {
                System.Text.Encoding.RegisterProvider(System.Text.CodePagesEncodingProvider.Instance);
                using var stream = data.OpenReadStream();
                using var reader = ExcelReaderFactory.CreateReader(stream);

                var conf = new ExcelDataSetConfiguration
                {
                    ConfigureDataTable = _ => new ExcelDataTableConfiguration
                    {
                        UseHeaderRow = false
                    }
                };

                var result = reader.AsDataSet(conf);
                DataTable table = result.Tables[0];
                if (table.Rows.Count > 0)
                    table.Rows.RemoveAt(0);

                // Xử lý dữ liệu
                var nhomCauHois = new List<SMT_NhomCauHoi>();
                var mon_hocs = await _serviceWrapper.Category.MonHoc.SelectAllAsync();
                foreach (DataRow row in table.Rows)
                {
                    try
                    {
                        var obj = new SMT_NhomCauHoi
                        {
                            code = row[0]?.ToString(),
                            name = row[1]?.ToString(),
                            id_mon = mon_hocs.FirstOrDefault(g => g.ky_hieu == row[2]?.ToString())?.id_mon ?? 0,
                            note = row[3]?.ToString(),
                            status = row[4]?.ToString() == "1",
                        };
                        obj.SetInsertInfo(this.GetCurrentUserId());
                        nhomCauHois.Add(obj);
                    }
                    catch (System.Exception)
                    {

                    }
                }
                if (nhomCauHois.Any())
                {
                    // Kiểm tra trùng lặp mã
                    foreach (var item in nhomCauHois)
                    {
                        var checkDuplicate = await _serviceWrapper.CauHoi.NhomCauHoi.CheckDuplicate(item.id_mon, item.code, 0);
                        if (!(checkDuplicate > 0))
                        {
                            await _serviceWrapper.CauHoi.NhomCauHoi.InsertAsync(item);
                        }
                    }

                    //var tasks = nhomCauHois.Select(g => 

                    //_serviceWrapper.CauHoi.NhomCauHoi.InsertAsync(g)
                    //);
                    //await Task.WhenAll(tasks);
                }
                return new SuccessResult<bool>(true);
            }
            catch (System.Exception)
            {
                return new ErrorResult<bool>("Import thất bại");
            }
        }

        public async Task<IEnumerable<SMT_NhomCauHoi_Vm>> SelectAllVmAsync()
        {
            var list = await _repositoryWrapper.CauHoi.NhomCauHoi.SelectAllVmAsync();
            if (list.Any())
            {
                var ids = list.Select(g => g.id).ToList();
                var muc_tri_nangs = await _repositoryWrapper.CauHoi.NhomCauHoi_MucTriNang.SelectByNhomsAsync(ids);
                foreach (var item in list)
                {
                    item.muc_tri_nangs = muc_tri_nangs.Where(p => p.id_nhomcauhoi == item.id).ToList();
                }
            }
            return list;
        }
        public Task<SMT_NhomCauHoi> SelectIdNhomCauHoi(int id)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi.SelectIdNhomCauHoi(id);
        }

        public Task<SMT_NhomCauHoi_Vm> SelectVmByIdAsync(int id)
        {
            return _repositoryWrapper.CauHoi.NhomCauHoi.SelectVmByIdAsync(id);
        }
    }
}