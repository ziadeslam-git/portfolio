# Foundations

Use the CSS variables from `design-handoff/tokens/tokens.css` and its Tailwind configuration. Light uses paper and white surfaces; dark uses ink surfaces. Purple is the primary identity: `#5B3BE8` in light mode and `#6E4FF2` in dark mode. Signal red `#FF0000` is limited to one detail per view and never used for buttons or body text. Exact component colors and spacing are specified in `design-handoff/design-reference/Main.dc.html`.

Use Inter Tight for headings and body, Instrument Serif italic for one purple accent word in a headline, JetBrains Mono for labels and metadata, and IBM Plex Sans Arabic for Arabic text. Headings use bold sans type and one italic serif accent word.

Use the supplied logo at 28px, never larger than 32px. Use the two supplied logo pieces to frame photographs; the hero uses the bottom-left and top-right corners. Avoid glow, gradient washes, decorative fake 3D, and heavy glass cards. Glass is reserved for navigation and panels over the hero photo.

Theme follows the saved preference or system preference, is applied before first paint, and remains readable with WCAG AA contrast in both modes.
