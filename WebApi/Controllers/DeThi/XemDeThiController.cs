using Contract.Repository.DeThi;
using Contract.Service;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Model.Table;
using DinkToPdf.Contracts;
using System;
using DinkToPdf;
using PuppeteerSharp;
using PuppeteerSharp.Media;

namespace WebApi.Controllers.DeThi
{
    [Route("api/xem-de-thi")]
    [ApiController]
    public class XemDeThiController : BaseController
    {
        private IXemDeThiService _xemDeThiService;
        private readonly IConverter _converter;
        public XemDeThiController(IServiceWrapper serviceWrapper, IConverter converter) : base(serviceWrapper)
        {
            this._xemDeThiService = _serviceWrapper.DeThi.XemDeThi;
            _converter = converter;
        }

        [HttpPost, Route("select-by-request")]
        public async Task<ContentResult> SelectXemDeThiAsync([FromBody] SMT_XemDeThi_Request request)
        {
            var list = await _xemDeThiService.SelectXemDeThiAsync(request);
            return this.OK(list);
        }

        [HttpPost("select-by-id")]
        public async Task<ContentResult> SelectDeThiByIdAsync([FromBody] SMT_XemDeThi_Request request)
        {
            var list = await _xemDeThiService.SelectDeThiByIdAsync(request);
            
            return this.OK(list);
        }

        [HttpPost("export-pdf")]
        public async Task<ContentResult> ExportPdfAsync([FromBody] SMT_XemDeThi_Request request)
        {
            var content = await _xemDeThiService.SelectDeThiByIdAsync(request);

            var html = $@"
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset='utf-8'/>
      <style>
        body {{ font-family: 'Times New Roman', Times, serif; font-size: 13pt; }}
      </style>
      <script>
        window.MathJax = {{
          tex: {{ inlineMath: [['$', '$'], ['\\(', '\\)']] }},
          svg: {{ fontCache: 'global' }},
          startup: {{
            typeset: false  // Quan trọng: tắt auto-typeset để mình gọi thủ công
          }}
        }};
      </script>
      <script id='MathJax-script' src='https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js'></script>
    </head>
    <body>
      {content}
    </body>
    </html>";

            await new BrowserFetcher().DownloadAsync();
            using var browser = await Puppeteer.LaunchAsync(new LaunchOptions
            {
                Headless = true,
                Args = new[] { "--no-sandbox", "--disable-setuid-sandbox" }
            });

            using var page = await browser.NewPageAsync();

            // Log để debug MathJax
            page.Console += (_, e) =>
            {
                Console.WriteLine("BROWSER LOG: " + e.Message.Text);
            };

            await page.SetContentAsync(html, new NavigationOptions
            {
                WaitUntil = new[] { WaitUntilNavigation.Networkidle0 }
            });

            // Gọi MathJax render thủ công và chờ hoàn tất
            await page.EvaluateFunctionAsync(@"() => {
        return MathJax.startup.promise
            .then(() => MathJax.typesetPromise())
            .then(() => { console.log('✅ MathJax render xong'); });
    }");

            // Xuất PDF
            var pdfBytes = await page.PdfDataAsync(new PdfOptions
            {
                Format = PaperFormat.A4,
                PrintBackground = true,
                MarginOptions = new PuppeteerSharp.Media.MarginOptions
                {
                    Top = "10mm",
                    Bottom = "10mm",
                    Left = "10mm",
                    Right = "10mm"
                }
            }); 

            var fileName = $"Dethi_{DateTime.Now:yyyyMMddHHmmss}.pdf";
            return this.OK(File(pdfBytes, "application/pdf", fileName));
        } 

        [HttpPost("export-answer")]
        public async Task<IActionResult> ExportAnswerAsync([FromBody] SMT_XemDeThi_Request request)
        {
            var content = await _xemDeThiService.SelectDeThiByIdAsync(request);

            var globalSettings = new GlobalSettings
            {
                ColorMode = ColorMode.Color,
                Orientation = Orientation.Portrait,
                PaperSize = PaperKind.A4,
                Margins = new MarginSettings { Top = 10, Bottom = 10, Left = 10, Right = 10 }
            };

            var objectSettings = new ObjectSettings
            {
                PagesCount = true,
                HtmlContent = content,
                WebSettings = { DefaultEncoding = "utf-8" },
                HeaderSettings = { FontName = "Arial", FontSize = 9, Right = "Page [page] of [toPage]", Line = true, Spacing = 2.812 },
                FooterSettings = { FontName = "Arial", FontSize = 9, Line = true, Center = "Report Footer" }
            };

            var pdf = new HtmlToPdfDocument()
            {
                GlobalSettings = globalSettings,
                Objects = { objectSettings }
            };

            byte[] pdfBytes = _converter.Convert(pdf);
            var fileName = $"DapAn_{DateTime.Now:yyyyMMddHHmmss}.pdf"; 
            return this.OK(File(pdfBytes, "application/pdf", fileName));
        }
    }
}
