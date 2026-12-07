# Cameek.W3CssJs.Gsap

![NuGet](https://img.shields.io/nuget/v/Cameek.W3CssJs.Gsap?label=NuGet\&logo=nuget)
![.NET](https://img.shields.io/badge/.NET-10.0-blue?logo=dotnet)

**Cameek.W3CssJs.Gsap** is a Razor Class Library (RCL) providing static assets (JavaScript) for [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/). It facilitates easy integration of powerful animation capabilities into Blazor WebAssembly and Blazor Server applications.

## Run the samples

Open [Cameek.W3CssJs.Gsap.slnx](Cameek.W3CssJs.Gsap.slnx) with the .NET 10 SDK.
The [.NET 10 library](Cameek.W3CssJs.Gsap/) provides the package assets. Both hosts use the
[same Razor sample pages](samples/Cameek.W3CssJs.Gsap.Samples/Pages/). Tween an element, play a timeline, or animate along a motion path.

| Host | Project directory | Local address |
| --- | --- | --- |
| Interactive Blazor Server | [WebServer](samples/Cameek.W3CssJs.Gsap.Samples.WebServer/) | `http://localhost:5090` |
| Standalone WebAssembly PWA | [WebAssembly](samples/Cameek.W3CssJs.Gsap.Samples.WebAssembly/) | `http://localhost:5124` |

In either host directory run `dotnet run --configuration Release`, or `dotnet watch`
for Hot Reload. Run67’s **Run** and **Run & Watch** favorites run the same commands.
[Run67 project actions](.run67/README.md)

To try the PWA offline, publish from the repository root:

```sh
dotnet publish samples/Cameek.W3CssJs.Gsap.Samples.WebAssembly -c Release -o artifacts/wasm
```

Serve `artifacts/wasm/wwwroot/` on localhost or HTTPS with an `index.html` fallback.
Visit once online, wait for service worker activation, then disconnect and reload a
sample page. The [WebAssembly Dockerfile](samples/Cameek.W3CssJs.Gsap.Samples.WebAssembly/Dockerfile)
includes this routing setup. Build either host’s Dockerfile with the repository root as its context.

To pack the library with its .NET 10 SDK, run `bash .scripts/pack-library.sh`
from the repository root. Packages are written to `artifacts/nuget/`.

## Private container images

| Sample host | GHCR image |
| --- | --- |
| WebServer | `ghcr.io/cameekorg/cameek-w3cssjs-gsap-webserver-test` |
| WebAssembly PWA | `ghcr.io/cameekorg/cameek-w3cssjs-gsap-webassembly-test` |

Run **Publish private GSAP test images** from `main` in GitHub Actions for an image-only release.
Pushing a `vMAJOR.MINOR.PATCH` tag matching the wrapper version triggers both the image and NuGet workflows.
The image workflow tests each host on Linux x64, then publishes x64 and Arm64 images tagged with the
wrapper version and `sha-<full Git commit>`. For the newest stable Git tag, `:latest` points to the same image as the version tag. Both hosts listen on port `8080`.
Sign in to GHCR with package read access to pull them. [Image workflow](.github/workflows/publish-test-images.yml)

---

## ✨ Features

* Includes GSAP Core and plugins:

  * **Draggable, DrawSVGPlugin, EaselPlugin, Flip, GSDevTools, InertiaPlugin, MotionPathPlugin, MorphSVGPlugin, Observer, Physics Plugins, PixiPlugin, ScrollTrigger, ScrollSmoother, ScrollToPlugin, SplitText, TextPlugin** and more.
* Easy integration for animations and interactions
* Hosted under `_content/Cameek.W3CssJs.Gsap` for straightforward referencing in Blazor apps
* Suitable for rich user experiences, interactive UIs, and animations in Blazor projects

---

## 📦 Installation

Install from NuGet:

```bash
dotnet add package Cameek.W3CssJs.Gsap --version 3.16.3
```

Or reference directly in your `.csproj`:

```xml
<PackageReference Include="Cameek.W3CssJs.Gsap" Version="3.16.3" />
```

---

## 🛠 Usage

In your `index.html` (Blazor WebAssembly) or `_Host.cshtml` (Blazor Server), include GSAP assets:

```html
<script src="_content/Cameek.W3CssJs.Gsap/js/gsap.min.js"></script>

<script src="_content/Cameek.W3CssJs.Gsap/js/Draggable.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/DrawSVGPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/EaselPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/Flip.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/GSDevTools.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/InertiaPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/MotionPathHelper.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/MotionPathPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/MorphSVGPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/Observer.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/Physics2DPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/PhysicsPropsPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/PixiPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/ScrambleTextPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/ScrollTrigger.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/ScrollSmoother.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/ScrollToPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/SplitText.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/TextPlugin.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/EasePack.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/CustomEase.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/CustomBounce.min.js"></script>
<script src="_content/Cameek.W3CssJs.Gsap/js/CustomWiggle.min.js"></script>
```

### Example Usage

Basic GSAP animation in a Blazor component:

```razor
<div id="animatedBox">Animate me!</div>

@code {
    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender)
        {
            await JS.InvokeVoidAsync("gsap.to", "#animatedBox", new { duration = 2, x = 100 });
        }
    }
}
```

---

## 💡 Tip: Blazor JS Interop

Wrap GSAP calls in a Blazor-friendly JS interop method for cleaner Razor components:

```js
// wwwroot/scripts/site.js
window.animateBox = (selector) => {
  gsap.to(selector, { duration: 2, rotation: 360 });
};
```

Then use in Razor components:

```razor
@inject IJSRuntime JS

<div id="spinBox">Spin me!</div>

<button @onclick="Spin">Animate</button>

@code {
    async Task Spin()
    {
        await JS.InvokeVoidAsync("animateBox", "#spinBox");
    }
}
```

---

## Refresh bundled assets

The wrapper bundles GSAP **3.15.1** from its official npm distribution. Existing
script URLs stay under `_content/Cameek.W3CssJs.Gsap/js/`; matching source maps
are included for browser debugging.

From the repository root, run the downloader (Python 3 is required):

```bash
bash .scripts/download-gsap.sh
```

On Windows, run `.scripts\download-gsap.bat` with Python 3 available as `python`.
The shared script pins the upstream version and npm SHA-512 integrity, downloads
all files before replacing assets, and refreshes the license from its official page.
No npm installation or CDN connection is required by consuming applications.

## 📄 License

The Cameek wrapper, samples and supporting code use the MIT license. The NuGet package includes it at `LICENSE`. [Cameek license](LICENSE)

The bundled GSAP scripts and source maps use the GSAP Standard No Charge License. NuGet displays this upstream license, and applications serve a copy at `_content/Cameek.W3CssJs.Gsap/LICENSE-gsap.txt`. [GSAP license](https://gsap.com/standard-license/)

---

## 👤 Author

Created and maintained by [CameekOrg](https://github.com/cameekorg). This project is intended for use across internal Cameek solutions.

---

## 📬 Related Projects

* [Cameek.W3CssJs.PrismJs](https://www.nuget.org/packages/Cameek.W3CssJs.PrismJs) – PrismJS for Blazor syntax highlighting
* [GSAP (GreenSock Animation Platform)](https://greensock.com/gsap/) – Professional-grade JavaScript animation framework
