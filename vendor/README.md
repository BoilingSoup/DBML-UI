# vendored iced backend patch

A patched copy of the iced 0.14 `iced_wgpu` crate, wired in through
`[patch.crates-io]` in the workspace `Cargo.toml`. The app builds and
runs correctly without it — the patch is a rendering-order fix, not a
build fix.

- `iced_wgpu` (0.14.0) — upstream's geometry `paste` lost 9f9cdcc's
  flush ordering in the 0.14 BufferStack rewrite: a `with_clip` draft's
  meshes render UNDER the parent's buffer-derived fills that follow,
  so the drag-covered tab's asterisk vanished behind the tab strip.
  The vendored copy flushes the parent's buffers into the mesh list
  before the draft's meshes at every paste.

Unmodified crate source from crates.io plus that one local change;
carries the upstream MIT license (iced's LICENSE file does not ship
inside the published crate, so it is added here verbatim).

The 0.13 era also vendored `iced_tiny_skia` (canvas text was never
clipped upstream). Both of those clip holes are fixed in 0.14 and the
vendored copy is gone — the crates.io `iced_tiny_skia` 0.14 crate
(dep dependency, no patch) stays for the tiny-skia fallback renderer
and the headless render tests.
