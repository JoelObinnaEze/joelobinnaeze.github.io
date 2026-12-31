# Joel Obinna-Eze’s engineering portfolio

Static GitHub Pages site for Joel’s FPGA, embedded firmware, and validation work. The homepage lives in `index.html`. Case studies have their own `index.html` files under `projects/` and `experience/`. Shared styles and local media live in `assets/`.

## Local preview

From the repository root, run `python -m http.server 8000` and open [the local site](http://localhost:8000/). To test a project-site path, serve the parent folder and open `http://localhost:8000/<repository-name>/`.

## GitHub Pages

Push the site to `main` of `joelobinnaeze.github.io` for the user site, or use another repository for a project site. In the repository’s **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. The root `.nojekyll` file lets GitHub serve the static files directly. If the publishing URL changes, update the homepage `og:url` and `og:image` URLs in `index.html`. The rendered site uses relative paths for navigation and assets. [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Media credits

- Joel Obinna-Eze, Rasterion. `assets/pong-hardware.jpg`, `assets/pong-demo.mp4`, and `assets/rp2040-tang-nano-wiring.jpg` are the original files in [Rasterion’s media directory](https://github.com/JoelObinnaEze/rasterion/tree/main/media).
- `assets/rasterion-v2-demo.mp4` is a web encode of Joel Obinna-Eze’s hardware demo from the [Rasterion v2.0.0 release](https://github.com/JoelObinnaEze/rasterion/releases/tag/v2.0.0). `assets/rasterion-v2-poster.jpg` is a still from the same clip.
- The homepage chip illustration (`assets/chip.webp`) and share thumbnail (`assets/portfolio-share.png`) were generated with ImageGen.
- Joel Obinna-Eze, SiliconLM. `assets/respecialization.mp4` and the three `respecialization*.png` stills come from the [original V2 capture](https://github.com/JoelObinnaEze/siliconlm/blob/main/results/v2/respecialization.gif).
- The [SiliconLM SKY130 layout](https://github.com/JoelObinnaEze/siliconlm/blob/v3.0.0/results/v2/asic/shared/routing.png) is the original routing view from the project archive.
- The Rasterion waveform plots the Verilator VCD from the [asynchronous FIFO testbench](https://github.com/JoelObinnaEze/rasterion/blob/v2.0.0/sim/tb_async_fifo.sv), with waveform dumping enabled. The RTL Investigator waveform plots the archived [formal counterexample replay](https://github.com/JoelObinnaEze/rtl-detective/blob/e9f41444bc13a0b7725528b23e97840ab3345c7f/benchmark/examples/rasterion-formal-witness.vcd).
- The LinkForge and SOAR diagrams summarize the supplied design and harness descriptions in HTML and CSS.
- Geist by Vercel is provided under the [SIL Open Font License](assets/geist-OFL.txt).
