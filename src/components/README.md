# Component organization

| Folder   | Role                                                                        | Examples                                                                                                  |
| -------- | --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `fix`    | The shared page shell and elements that stay in the same place across pages | `SiteShell`, `Header`, `Footer`                                                                           |
| `system` | Complete sections and features that pages can use directly                  | `Hero`, `Banner`, `ContentSection`, `GridSteps`, `Partners`, `MembershipForm`, `AnnualFinancialReports`   |
| `static` | Internal components used by the shell or a system component                 | Background images, paisley decorations, donation dialogs, PDF viewers, structured data, and error screens |

Keep each component in its own file. Import the component directly to preserve
its server/client boundary. Components in `static/errors` remain together with
their translations and styles; Next.js error entry points stay in `src/app`.
