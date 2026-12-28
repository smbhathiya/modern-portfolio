# Nano-mesh redesign

**Intent.** Replace the HUD look with a futuristic, fluid nano-net. The mesh is
the one bold element; everything around it stays quiet and readable.

**Goals.** A connected, liquid mesh that reacts to pointer and scroll. Real
screenshots before placeholders. A much shorter page. Plain labels. Visible FAQs.

**Non-goals.** No copy rewrite of bios or projects, no new dependencies, no
backend for the contact form (it still opens the visitor's mail app).

**Must not happen.** Text that is hard to read over the mesh, a janky phone
experience, or motion for people who asked for none.

## Approaches
1. **Raw WebGL2 lattice (chosen).** Full control, no library weight.
2. Three.js: easier 3D, but a large download for one object.
3. 2D canvas: simplest, but too slow for a dense mesh and has no real depth.

## Design
- **Mesh:** a graphene (honeycomb) lattice. Liquid sheet in the hero, flows into
  a ring around the portrait in About, then a dim calm sheet behind the rest.
- **Colour:** ink `#060b1f`, cyan `--hud`, violet `--hud-2`, mist text. Festival
  themes keep overriding the same variables, so they recolour the mesh.
- **Type:** Unbounded (headings), Hanken Grotesk (everything else).
- **Hexagon motif carries meaning:** skills are lattice cells that link to the
  skills they ship with; desktop apps get icons drawn in lit cells.
- **Projects:** screenshots, then desktop apps, then a compact internal list.
- **Load:** the lattice assembles in about a second; no blocking boot screen.
- **Motion safety:** still frame under reduced motion, plus a pause control.
