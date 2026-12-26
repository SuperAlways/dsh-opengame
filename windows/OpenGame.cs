using System;
using System.Drawing;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

internal sealed class GameWindow : Form
{
    const string Home = "https://opengame.example/";
    readonly WebView2 browser = new WebView2();
    readonly string evidence;
    readonly string profile;
    FormBorderStyle savedStyle;
    FormWindowState savedState;

    GameWindow(string testPath)
    {
        evidence = testPath;
        profile = evidence == null
          ? Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "OpenGame", "Player")
          : Path.Combine(Path.GetTempPath(), "OpenGame-check-" + Guid.NewGuid().ToString("N"));
        Text = "OpenGame";
        Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        BackColor = Color.White;
        Width = 1360;
        Height = 920;
        MinimumSize = new Size(460, 390);
        StartPosition = FormStartPosition.CenterScreen;
        browser.Dock = DockStyle.Fill;
        Controls.Add(browser);
        if (evidence != null) {
            ShowInTaskbar = false;
            Opacity = 0;
        }
        Shown += async (s,e) => await Initialize();
    }

    async Task Initialize()
    {
        try {
            var env = await CoreWebView2Environment.CreateAsync(null, profile);
            await browser.EnsureCoreWebView2Async(env);
            var web = browser.CoreWebView2;
            web.Settings.AreHostObjectsAllowed = false;
            web.Settings.IsWebMessageEnabled = false;
            web.Settings.IsStatusBarEnabled = false;
            web.SetVirtualHostNameToFolderMapping("opengame.example",
              Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "web"),
              CoreWebView2HostResourceAccessKind.DenyCors);
            web.NavigationStarting += (s,e) => {
                if (!e.Uri.StartsWith(Home, StringComparison.OrdinalIgnoreCase)) e.Cancel = true;
            };
            web.NewWindowRequested += (s,e) => {
                e.Handled = true;
                Uri target;
                if (e.IsUserInitiated && Uri.TryCreate(e.Uri, UriKind.Absolute, out target)
                  && target.Scheme == Uri.UriSchemeHttps && target.Host != "opengame.example"
                  && MessageBox.Show("在浏览器打开 " + target.Host + " ?", "OpenGame",
                     MessageBoxButtons.YesNo, MessageBoxIcon.Question)==DialogResult.Yes)
                    System.Diagnostics.Process.Start(new System.Diagnostics.ProcessStartInfo(target.AbsoluteUri) {UseShellExecute=true});
            };
            web.ContainsFullScreenElementChanged += (s,e) => {
                if (web.ContainsFullScreenElement) {
                    savedStyle = FormBorderStyle;
                    savedState = WindowState;
                    FormBorderStyle = FormBorderStyle.None;
                    WindowState = FormWindowState.Maximized;
                } else {
                    FormBorderStyle = savedStyle;
                    WindowState = savedState;
                }
            };
            web.Navigate(Home+"index.html");
            if (evidence != null) {
                await WaitFor("document.querySelector('.hero') !== null");
                await Task.Delay(450);
                using(var output=File.Create(evidence))
                    await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,output);
                await web.ExecuteScriptAsync("document.querySelector('.hero [data-a=play]').click()");
                await WaitFor("!!document.querySelector('#frame iframe')");
                await WaitFor("document.querySelector('.badge:not(.partial)')!==null");
                await Task.Delay(800);
                using(var output=File.Create(Path.ChangeExtension(evidence,"game.png")))
                    await web.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,output);
                await web.ExecuteScriptAsync("document.querySelector('#bar [data-a=exit]').click()");
                await WaitFor("document.querySelector('#screen').hidden && !!document.querySelector('.tile')");
                Environment.ExitCode=0;
                Close();
            }
        } catch(Exception e) {
            Environment.ExitCode=1;
            if(evidence==null)
                MessageBox.Show("请检查 Microsoft Edge WebView2 Runtime。\n"+e.Message, "OpenGame");
            else File.WriteAllText(Path.ChangeExtension(evidence,"error.txt"),e.ToString());
            Close();
        }
    }

    async Task WaitFor(string condition)
    {
        for(int i=0;i<160;i++){
            if(await browser.CoreWebView2.ExecuteScriptAsync(condition)=="true")return;
            await Task.Delay(150);
        }
        throw new Exception(condition + " " + await browser.CoreWebView2.ExecuteScriptAsync("document.body.innerText.slice(-500)"));
    }

    [STAThread]
    static void Main(string[] args)
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        var file=args.Length==2 && args[0]=="--smoke-test"?Path.GetFullPath(args[1]):null;
        Application.Run(new GameWindow(file));
    }
}
