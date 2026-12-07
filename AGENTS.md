# Developing Cameek.W3CssJs.Gsap

## Project layout

- `Cameek.W3CssJs.Gsap/` contains the Razor class library published to NuGet.
- `samples/Cameek.W3CssJs.Gsap.Samples/` contains demo pages and components shared by both hosts. Add new demos here so they run in both environments.
- `samples/Cameek.W3CssJs.Gsap.Samples.WebServer/` and `samples/Cameek.W3CssJs.Gsap.Samples.WebAssembly/` contain the server host and standalone WebAssembly PWA. Keep hosting, startup and PWA assets in the appropriate host.

Refresh the pinned distribution with `bash .scripts/download-gsap.sh`. The sample hosts load the core script and plugins from `_content/Cameek.W3CssJs.Gsap/js/`. Keep those URLs stable and preserve the existing public members of `PathsGsapJs`. The root MIT license covers Cameek’s code. Keep the upstream GSAP Standard No Charge License with the assets and as the NuGet package license file.

## Build and verify

Use the SDK selected by `global.json`. From the repository root, build all four projects and run the release and project script tests.

```bash
dotnet build Cameek.W3CssJs.Gsap.slnx -c Release
bash .scripts/test-release-scripts.sh
bash .scripts/test-project-scripts.sh
```

To try a change in a browser, start either host with `dotnet run --project samples/Cameek.W3CssJs.Gsap.Samples.WebServer` or `dotnet run --project samples/Cameek.W3CssJs.Gsap.Samples.WebAssembly`. The Run67 favorites include Run and Watch for each host. When editing a flow, show the native command and arguments, give each step a brief purpose comment and an emoji title, and leave a blank line between steps. [Run67 actions](.run67/README.md)

## Package and release

- `bash .scripts/pack-library.sh` writes local NuGet artifacts under `artifacts/nuget/`. Verify the packaged assets and license notices when changing distribution contents.
- The library project holds the package version. Release tags use `v<version>`. The NuGet workflow verifies the tag, and the image workflow smoke-tests both sample hosts and checks GHCR package visibility. Follow the workflow conventions when editing these jobs. [Workflow instructions](.github/AGENTS.md)
