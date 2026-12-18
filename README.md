# Dayline

One workspace for Projects, Clients, Finance, Hiring and Sales. This frontend prototype uses fictional data from a production studio.

**[Home](https://ayushy21.github.io/dayline/)** · [Bloom Skincare call brief](https://ayushy21.github.io/dayline/#clients/bloom) · [Editor view](https://ayushy21.github.io/dayline/?role=editor#home) · [Design system](https://ayushy21.github.io/dayline/#system)

![Dayline Home with the next call, daily queue and schedule](docs/home.png)

## Take a two-minute tour

1. **Start on Home.** It’s 9:50 AM on Monday, May 11, 2026. The clock stays fixed so the next call is always ten minutes away. The latest client message sits above the queue. Six items need studio action and four need client input.
2. **Select Waiting on client.** The label, count and colour make ownership clear. Filter by app or use Ctrl K / Command K to find a task or client.
3. **Open the call brief.** Read Nina’s message and see one item from each app. Open a row for its owner, deadline, context and suggested question. Check off discussion points as you go or copy the brief to your clipboard.
4. **Try the editor view.** Switch from Studio lead to Editor in the header. Leo sees Projects and Clients. The same choice filters the schedule, search, task list, agenda and copied text. The URL retains the view when shared.
5. **Mark an item complete.** Its other views update from the same record. Expand Completed to reopen it. Agenda checks are independent of work completion.

[Call brief preview](docs/brief.png) · [Editor preview](docs/editor.png) · [Phone preview](docs/phone.png)

## Design and implementation

The [design system](https://ayushy21.github.io/dayline/#system) documents colours, the Inter type scale, 4px spacing and eight live components. The button, input, table row, status tag, card, tabs, empty state and alert use shared templates in [ui.mjs](ui.mjs) and tokens in [system.css](system.css). [views.mjs](views.mjs) composes them for each screen. The shell and responsive layouts live in [layouts.css](layouts.css).

[model.mjs](model.mjs) supplies 15 tasks, three clients, two roles and the schedule. The role switch demonstrates a frontend view. All sample data ships to the browser. There is no server-side authorization or live integration. Completion and agenda choices are stored locally in the browser.

## Run and check

Serve the repository root with `python -m http.server 8063` and visit [localhost](http://127.0.0.1:8063/). The app has no build step or runtime package dependencies.

Run `node --test` with Node 22 for the data checks. The optional browser checks use Playwright and Chromium.

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node checks/browser.cjs
```

With the server running, the browser checks cover navigation, visibility of the latest message, filters, role changes, copying, completion and the component page at four viewport sizes. Pass a deployed URL ending with a slash as the first argument to test the hosted app.

## Credits

The app uses locally served [Inter](assets/Inter-LICENSE.txt) and [Lucide](assets/Lucide-LICENSE.txt), with original SVG client marks and lake artwork. OpenAI Codex assisted with design, implementation, sample data, testing and deployment.
