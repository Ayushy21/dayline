import { apps, clients, stateNames } from "./model.mjs";

export const icon = name => `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
export const appIcon = id => `<span class="app-icon ${id}">${icon(apps[id].icon)}</span>`;
export function brand(id) {
  const marks = {
    bloom: Array.from({ length: 7 }, (_, i) =>
      `<ellipse cx="12" cy="6.6" rx="3.5" ry="5.8" transform="rotate(${i * 360 / 7} 12 12)"/>`).join("") +
      '<circle cx="12" cy="12" r="3.1" fill="white"/>',
    north: '<path d="M1 21V7l6-4v15zm8-17 6 4v12l-6-4zm8 17V7l6-4v15z"/>',
    kilo: '<path d="M1 4h22l-5 6H6zm5 8h12l-6 9z"/>',
  };
  return `<svg aria-hidden="true" class="brand ${id}" viewBox="0 0 24 24">${marks[id]}</svg>`;
}

// All labels and attributes below come from the local fixture or static templates.
// User-entered search terms are used only for filtering.
export function button(label, attrs, variant = "secondary", before = "", after = "") {
  const element = attrs.startsWith("href=") ? "a" : "button";
  return `<${element} class="btn ${variant}" ${attrs}>${before && icon(before)}${label}${after && icon(after)}</${element}>`;
}

export function input(id, placeholder, label) {
  return `<label class="field">${icon("search")}<input id="${id}" type="search" aria-label="${label}"
    placeholder="${placeholder}" autocomplete="off"></label>`;
}

export function tag(state) {
  return `<span class="tag ${state}"><i></i>${stateNames[state]}</span>`;
}

export function card(content, style = "") {
  return `<section class="card ${style}">${content}</section>`;
}

export function row(item, context = "home") {
  const app = apps[item.app].name;
  const company = clients[item.client].name;
  const meta = context === "brief" ? app + " · " + item.owner : app + " · " + company;
  return `<button class="row" data-item="${item.id}">
    ${appIcon(item.app)}
    <span class="row-copy"><strong>${item.title}</strong><small>${meta}</small></span>
    ${tag(item.state)}<span class="due">${item.due}</span>${icon("chevron-right")}
  </button>`;
}

export function tabs(options, value, group, label) {
  return `<div class="tabs" role="group" aria-label="${label}">
    ${options.map(([key, text, count]) => `<button data-group="${group}" data-tab="${key}" aria-pressed="${key === value}">
      ${text}${count === undefined ? "" : `<span>${count}</span>`}</button>`).join("")}
  </div>`;
}

export function empty(title, text, action = "") {
  return `<div class="empty">${icon("inbox")}<h3>${title}</h3><p>${text}</p>${action}</div>`;
}

export function alertBox(text, type = "info") {
  return `<div class="alert ${type}">${icon(type === "success" ? "circle-check" : "info")}<div>${text}</div></div>`;
}

export const colors = [
  ["Action", "blue", "#245BE1"], ["Ink", "ink", "#17233C"], ["Muted", "muted", "#606E85"],
  ["Line", "line", "#E2E7F0"], ["Canvas", "canvas", "#F6F8FC"], ["Surface", "paper", "#FFFFFF"],
  ["Waiting on us", "us", "#2257CB"], ["Waiting on client", "client", "#935000"],
  ["Completed", "done", "#087553"],
];

export function designPage(sample, selected) {
  const section = (title, content) => card(`<h3>${title}</h3><div class="specimen">${content}</div>`, "spec");
  return `<div class="page-heading"><h1>Design system</h1></div>
    <p class="intro">The colours, type and components used across Dayline.</p>
    <h2>Foundations</h2>
    ${card(colors.map(([name, key, hex]) => `<div><div class="paint" style="background:var(--${key})"></div>
      <strong>${name}</strong><small>${hex}</small></div>`).join(""), "swatches")}
    <div class="samples">
      ${section("Type scale · Inter", [["display","Display",28],["title","Title",21],["section","Section",17],["body","Body",14],["label","Label",13],["caption","Caption",12]]
        .map(([token, name, size]) => `<div class="ruler"><span style="font-size:var(--${token});font-weight:${size > 14 ? 670 : 450}">${name}</span><small>${size}px</small></div>`).join(""))}
      ${section("Spacing · 4px base", [4,8,12,16,20,24,32,40].map(size =>
        `<div class="ruler"><span style="width:var(--s${size})"></span><small>${size}px</small></div>`).join(""))}
    </div>
    <h2>Components</h2>
    <div class="samples">
      ${section("01 · Button", button("Open brief", 'href="#clients/bloom"', "primary", "", "arrow-right") +
        button("Search", "data-search", "secondary", "search") + button("Disabled", "disabled"))}
      ${section("02 · Input", input("example", "Search the components below", "Filter components"))}
      ${section("03 · Table row", row(sample))}
      ${section("04 · Status tag", Object.keys(stateNames).map(tag).join(""))}
      ${section("05 · Card", card("<h3>Launch review</h3><p>Bloom Skincare · 10:00 AM</p>","example"))}
      ${section("06 · Tabs", tabs([["today","Today"],["later","Upcoming"]], selected, "example", "Sample tabs") +
        `<p>${selected === "today" ? "Today’s calls" : "Upcoming calls"}</p>`)}
      ${section("07 · Empty state", empty("All caught up", "No more items need attention."))}
      ${section("08 · Alert", alertBox("The next client call starts in 10 minutes.") + alertBox("Brief copied.", "success"))}
    </div>`;
}
