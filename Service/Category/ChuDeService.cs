using System.Data;
using Contract.Repository.Category;
using Contract.Service.Category;
using ExcelDataReader;
using Microsoft.AspNetCore.Http;
using Model.Base;
using Model.Table;
using Service.Base;

namespace Service.Category
{
    public class ChuDeService : CRUDService<SMT_ChuDe>, IChuDeService
    {
        public ChuDeService(IServiceProvider serviceProvider) : base(serviceProvider)
        {
            this._repositoryBase = _repositoryWrapper.Category.ChuDe;
        }

        public Task<IEnumerable<SMT_ChuDe_Vm>> SelectVmAsync(int id_nhomcauhoi)
        {
            return _repositoryWrapper.Category.ChuDe.SelectVmAsync(id_nhomcauhoi);
        }
        public async Task<FunctionResult<bool>> ImportAsync(IFormFile data, int id_nhomcauhoi = 0)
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
                var list = new List<SMT_ChuDe_Import>();
                foreach (DataRow row in table.Rows)
                {
                    try
                    {
                        var obj = new SMT_ChuDe_Import
                        {
                            ma = row[0]?.ToString(),
                            name = row[1]?.ToString(),
                            note = row[2]?.ToString(),
                            ma_cha = row[3]?.ToString(),
                            status = row[4]?.ToString() == "1",
                            parent_id = 0,
                            id_nhomcauhoi = id_nhomcauhoi,
                        };
                        obj.SetInsertInfo(this.GetCurrentUserId());
                        list.Add(obj);
                    }
                    catch (System.Exception)
                    {

                    }
                }
                if (list.Any())
                {
                    var maToItem = list.ToDictionary(x => x.ma);
                    var sortedList = new List<SMT_ChuDe_Import>();
                    var visited = new HashSet<string>();

                    void Visit(SMT_ChuDe_Import item)
                    {
                        if (visited.Contains(item.ma)) return;

                        if (!string.IsNullOrEmpty(item.ma_cha) && maToItem.TryGetValue(item.ma_cha, out var parent))
                        {
                            Visit(parent);
                        }

                        visited.Add(item.ma);
                        sortedList.Add(item);
                    }

                    foreach (var item in list)
                    {
                        Visit(item);
                    }

                    var maToId = new Dictionary<string, int>();
                    foreach (var item in sortedList)
                    {
                        var smtChuDe = new SMT_ChuDe
                        {
                            name = item.name,
                            note = item.note,
                            parent_id = 0,  
                            id_nhomcauhoi = item.id_nhomcauhoi,
                            status = item.status
                        }; 
                        smtChuDe.SetInsertInfo(this.GetCurrentUserId()); 
                        if (!string.IsNullOrEmpty(item.ma_cha) && maToId.TryGetValue(item.ma_cha, out var parentId))
                        {
                            smtChuDe.parent_id = parentId;
                        } 
                        var newId = await _repositoryBase.InsertAsync(smtChuDe); 
                        if (!string.IsNullOrEmpty(item.ma))
                        {
                            maToId[item.ma] = newId;
                        }
                    }
                }
                return new SuccessResult<bool>(true);
            }
            catch (System.Exception)
            {
                return new ErrorResult<bool>("Import thất bại");
            }
        }
    }
}