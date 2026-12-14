// Build with /target:winexe. No shell text or paths are accepted from callers.
using System;
using System.Diagnostics;
using System.IO;
using System.Threading;

internal static class QuietNight {
    [STAThread]
    static int Main(string[] args) {
        try {
            if (args.Length != 1) return 64;
            string entry;
            string role = args[0];
            switch (role) {
                case "auth": entry = "sumalabo-night-auth-probe-entry.cmd"; break;
                case "morning":
                case "mobile": entry = "sumalabo-night-entry.cmd"; break;
                case "watch":
                case "mobile-watch": entry = "sumalabo-night-watchdog-entry.cmd"; break;
                default: return 64;
            }
            string folder = AppDomain.CurrentDomain.BaseDirectory;
            if (!File.Exists(Path.Combine(folder,entry))) return 66;
            bool article = role == "morning" || role == "mobile";
            using (Mutex gate = new Mutex(false, @"Local\SumalaboQuietNightArticles")) {
                if (article) {
                    try { if (!gate.WaitOne(0)) return 20; }
                    catch (AbandonedMutexException) { /* lock acquired after an interrupted run */ }
                }
                try {
                    ProcessStartInfo info = new ProcessStartInfo(Path.Combine(Environment.SystemDirectory,"cmd.exe"), "/d /c " + entry);
                    info.WorkingDirectory = folder;
                    info.UseShellExecute = false;
                    info.CreateNoWindow = true;
                    info.WindowStyle = ProcessWindowStyle.Hidden;
                    info.EnvironmentVariables["SUMALABO_SLOT"] = role.StartsWith("mobile") ? "mobile" : "morning";
                    info.EnvironmentVariables["VIPS_CONCURRENCY"] = "2";
                    info.EnvironmentVariables["RAYON_NUM_THREADS"] = "2";
                    using (Process child = Process.Start(info)) {
                        try { child.PriorityClass = ProcessPriorityClass.BelowNormal; }
                        catch (InvalidOperationException) { /* already finished */ }
                        catch (System.ComponentModel.Win32Exception) { /* scheduler priority remains */ }
                        child.WaitForExit();
                        return child.ExitCode;
                    }
                } finally { if (article) gate.ReleaseMutex(); }
            }
        } catch (Exception) { return 70; }
    }
}
