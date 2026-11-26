# Error pages

Keep error-page markup, translations, and styles in this folder.

| File                     | Purpose                                                      |
| ------------------------ | ------------------------------------------------------------ |
| `ErrorPage.jsx`          | Shared layout, localized home link, and retry action         |
| `ErrorPage.module.css`   | Self-contained styles that also work without the site layout |
| `content.js`             | English, Persian, and Dutch messages and language selection  |
| `NotFoundPage.jsx`       | Missing content inside a localized route                     |
| `GlobalNotFoundPage.jsx` | Standalone 404 for unmatched URLs                            |
| `RuntimeErrorPage.jsx`   | Recoverable errors inside a page                             |
| `GlobalErrorPage.jsx`    | Standalone fallback when a root layout fails                 |

The files named `error.jsx`, `global-error.jsx`, `not-found.jsx`, and
`global-not-found.jsx` in `src/app` are Next.js entry points. They only re-export
the implementations here; keep their required names and locations.

This project has separate root layouts for `/` and localized routes. Its global
404 uses Next.js's experimental `globalNotFound` option in `next.config.js` so it
can render independently of either layout. Production hosting must serve the
exported `out/404.html` with a 404 status. The local preview already does this.
