const gh = "https://github.com";

export const site = {
    name: "platform-updater", title: "Platform Updater", group: "Developer Tools",
    card: "Adds updates from GitHub Releases to Windows desktop apps written in .NET.",
    headline: "Updates for Windows Apps, From GitHub Releases",
    source: `${gh}/AbsoluteZeroDev/SubZeroDev.Platform.Updater`, licence: "MIT",
    intro: "Platform Updater is a .NET library that checks a public GitHub repository for a new release, verifies it, asks your app when it may restart, and installs it. It is built on Velopack.",
    status: "Preview, version 0.1.0 on NuGet. Windows x64 and .NET 10.",
    picture: (h) => h.flow(["Check", "Show the release", "Download and verify", "Ask to restart", "Install"], "Every install is confirmed unless the user has agreed to automatic ones."),
    overview: (h) => [
      h.part("What It Does", [
        "Checks automatically, or when the user asks.",
        "Lets your app put off the restart while work is open.",
        "Verifies a publisher signature when you give it a public key.",
        "Offers Stable and Preview channels. Needs no token and sends no usage data of its own.",
      ]),
      h.part("Limits", ["Without a signing key, anyone who can write your releases can change both a package and its checksum.", "The app must be installed with Velopack, or it reports that the installation is unsupported."]),
    ].join(""),
    docs: (h) => [
      h.head("Install"),
      h.code(`<PackageReference Include="SubZeroDev.Platform.Updater" Version="0.1.0" />`),
      h.head("Start Velopack First"),
      h.p("This must be the first thing your program does, before any single-instance check or window."),
      h.code(`[STAThread]
static void Main()
{
    Velopack.VelopackApp.Build().Run();
    // single-instance guard, then UI
}`),
      h.head("Create the Client"),
      h.code(`var updater = await UpdaterClient.CreateAsync(
    new UpdaterOptions("Contoso.App", new Uri("https://github.com/contoso/App.Releases"), settingsDirectory)
    {
        PackageSigningKey = publisherPublicKey,
    },
    restartCoordinator);
updater.StateChanged += (_, state) => dispatcher.BeginInvoke(() => Render(state));
Show(await updater.StartAutomaticCheckAsync());`, "The restart coordinator, Render and Show are your own."),
      h.head("What to Call"),
      h.table([
        ["StartAutomaticCheckAsync", "Checks, respecting the user's preferences and rate limits."],
        ["CheckAsync(CheckOrigin.Manual)", "Checks now and always returns a visible result."],
        ["InstallAsync", "Downloads, verifies, asks to restart, then installs."],
        ["DeferAsync", "Stops prompting for that version for 24 hours."],
      ]),
      h.head("Sign Your Releases"),
      h.steps([
        "Run scripts/New-SigningKey.ps1 to make a key pair outside the repository.",
        "Put the public key in your app as PackageSigningKey.",
        "Give the private key to the release script, and keep it apart from the token that writes releases.",
      ]),
    ].join(""),
  };
