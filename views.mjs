import { apps, clients, roles, today, stateNames } from "./model.mjs";
import { icon, appIcon, brand, card, button, row, tabs, empty, tag, alertBox } from "./ui.mjs";

export const square = (name, label, attrs) =>
  button("", `aria-label="${label}" title="${label}" ${attrs}`, "square", name);

export function navigation({ role, route, client, allowed }) {
  const member = roles[role];
  const link = (id, title, symbol, active) =>
    `<a href="#${id}" ${active ? 'aria-current="page"' : ""}>${symbol}${title}</a>`;
  return `<div class="wordmark"><a href="#home"><img src="assets/mark.svg" width="32" height="32" alt="">Dayline</a>
    ${square("x", "Close navigation", "data-close-nav")}</div>
    <nav>
      ${link("home", "Home", icon("house"), route === "home")}
      <h2>Apps</h2>
      ${allowed.map(id => link(id, apps[id].name, appIcon(id), id === route && !client)).join("")}
      <h2>My clients</h2>
      ${Object.entries(clients).map(([id, c]) => link("clients/" + id, c.name, brand(id), client === id)).join("")}
    </nav>
    <div class="rail-bottom">
      ${link("system", "Design system", icon("swatch-book"), route === "system")}
      <div class="profile"><span class="avatar">${member.initials}</span>
        <div>${member.name}<small>${member.title}</small></div></div>
    </div>`;
}

export function topBar({ route, client, role }) {
  const title = apps[route]?.name || (route === "system" ? "Design system" : "Home");
  return `${square("menu", "Open navigation", 'data-menu aria-controls="rail" aria-expanded="false"')}
    <div class="crumb">${client ? `<a href="#clients">Clients</a>${icon("chevron-right")}${clients[client].name}` :
      `${icon(apps[route]?.icon || (route === "home" ? "house" : "swatch-book"))}${title}`}</div>
    <button class="search-open" data-search aria-label="Search workspace">${icon("search")}<span>Search workspace</span><kbd>Ctrl K</kbd></button>
    <div class="role-picker"><span>View as</span>
      <label class="btn">${icon("user-round")}${roles[role].title}${icon("chevron-down")}
        <select id="role" aria-label="View as">
          <option value="lead" ${role === "lead" ? "selected" : ""}>Studio lead · 5 apps</option>
          <option value="editor" ${role === "editor" ? "selected" : ""}>Editor · 2 apps</option>
        </select>
      </label>
    </div>`;
}

function callBanner(id, isBrief = false) {
  const c = clients[id];
  const when = id === "bloom" ? "In 10 min" : "Today";
  const action = isBrief ? button("Copy brief", "data-copy", "primary", "copy") :
    button("Open call brief", `href="#clients/${id}"`, "primary", "", "arrow-right");
  return card(`<div class="call-content">
    <div class="call-label">${icon("video")}${isBrief ? "Client call" : "Next call"}<span>${when}</span></div>
    <div class="call-heading">${isBrief ? `<h2>${c.subject}</h2>` : `<h2>${brand(id)}${c.name}</h2>`}
      <span>${c.next} · ${c.length} min</span></div>
    <blockquote>“${c.quote}”</blockquote>
    <small>${icon("message-circle")}Last message from ${c.contact} · ${c.received}</small>
    ${action}
  </div>`, "call");
}

function timetable(events) {
  const entries = events.map((event, i) => {
    const el = event.client ? "a" : "button";
    const target = event.client ? `href="#clients/${event.client}"` : `data-item="${event.item}"`;
    return `<${el} ${target} class="event ${i === 0 ? "next" : ""}">
      <span class="dot"></span>
      <span><small>${event.next} · ${event.length} min</small>
        <strong>${event.name || event.subject}</strong>
        <small>${event.name ? event.subject : "Hiring · Internal"}</small></span>
      ${icon(event.client ? "video" : "users")}
    </${el}>`;
  }).join("");
  return card(`<div class="section-head"><h2>Today’s schedule</h2>${icon("calendar-days")}</div>
    <div class="events">${entries}</div>`, "side-panel");
}

function queue(state, title, source, context) {
  const { allowed, tab, filter, completed } = state;
  const subset = source.filter(item => !filter || item.app === filter);
  const open = subset.filter(item => item.state !== "done");
  const done = subset.filter(item => item.state === "done");
  const display = open.filter(item => tab === "all" || item.state === tab);
  const options = [["all", "All", open.length], ...["us", "client"].map(key =>
    [key, stateNames[key], open.filter(i => i.state === key).length])];
  const appFilter = context === "home" ? `<label class="btn filter">
    ${icon("list-filter")}${apps[filter]?.name || "All apps"}${icon("chevron-down")}
    <select id="filter" aria-label="Filter by app">
      <option value="">All apps</option>
      ${allowed.map(id => `<option value="${id}" ${filter === id ? "selected" : ""}>${apps[id].name}</option>`).join("")}
    </select></label>` : "";
  const noItems = open.length || filter ? empty("No matching items", "Try another view to see more work.",
    button("Clear filters", "data-clear")) : empty("All caught up", "No open items in this view.");
  return card(`<div class="section-head"><h2>${title}</h2>${appFilter}</div>
    ${tabs(options, tab, "queue", "Waiting on")}
    ${display.map(item => row(item, context)).join("") || noItems}
    ${done.length ? `<details class="resolved" ${completed ? "open" : ""}>
      <summary>Completed (${done.length})</summary>${done.map(item => row(item, context)).join("")}</details>` : ""}`, "queue");
}

export function home(state) {
  const firstName = roles[state.role].name.split(" ")[0];
  return `<div class="page-heading"><h1>Good morning, ${firstName}</h1><span>${icon("calendar-days")}${today}</span></div>
    ${callBanner("bloom")}
    <div class="split">
      ${queue(state, "Needs attention", state.items.filter(item => !item.later), "home")}
      ${timetable(state.events)}
    </div>`;
}

function agenda(id, items, checked) {
  const list = items.filter(item => item.state !== "done");
  const count = list.filter(i => checked.includes(i.id)).length;
  return card(`<div class="section-head"><h2>Call agenda</h2><small id="progress">${count} of ${list.length}</small></div>
    ${list.length ? list.map(item =>
      `<label class="topic"><input type="checkbox" data-topic="${item.id}" ${checked.includes(item.id) ? "checked" : ""}><span>${item.ask}</span></label>`).join("") :
      empty("Nothing outstanding", "All work for this client is complete.")}
    <div class="contact">${brand(id)}<div>${clients[id].contact}<small>${clients[id].role}</small></div></div>`, "side-panel");
}

export function brief(state) {
  const { client, items, checked } = state;
  const clientItems = items.filter(i => i.client === client);
  return `<div class="page-heading"><h1>${brand(client)}${clients[client].name}</h1>
    ${button("All clients", 'href="#clients"', "bare", "arrow-left")}</div>
    ${callBanner(client, true)}
    <div class="split">
      ${queue(state, "Before the call", clientItems, "brief")}
      ${agenda(client, clientItems, checked)}
    </div>`;
}

export function appPage(state) {
  const { route, items } = state;
  const list = items.filter(item => item.app === route);
  const directory = route === "clients" ? `<div class="directory">${Object.entries(clients).map(([id, client]) =>
    card(`<a href="#clients/${id}"><h2>${brand(id)}${client.name}${icon("arrow-up-right")}</h2>
      <p>${client.contact} · ${client.role}</p><small>${icon("video")}${client.next} · ${client.subject}</small></a>`)
  ).join("")}</div>` : "";
  return `<div class="page-heading"><h1>${appIcon(route)}${apps[route].name}</h1><span>${icon("calendar-days")}${today}</span></div>
    ${directory}${queue(state, route === "clients" ? "Client follow-ups" : "All work", list, "app")}`;
}

export function detail(item) {
  return `<div class="dialog-head">${appIcon(item.app)}${apps[item.app].name}
    ${square("x", "Close", "data-close autofocus")}</div>
    <h2 id="dialog-title">${item.title}</h2>
    ${tag(item.state)}
    <dl><dt>Client</dt><dd>${brand(item.client)}${clients[item.client].name}</dd>
      <dt>Owner</dt><dd>${item.owner}</dd>
      <dt>Due</dt><dd>${item.later ? "" : "Today · "}${item.due}</dd></dl>
    <p>${item.note}</p>
    ${item.state !== "done" ? alertBox(`<strong>On the call</strong><br>${item.ask}`) : ""}
    <div class="actions">${button("Client brief", `href="#clients/${item.client}"`, "secondary", "", "arrow-up-right")}
      ${button(item.state === "done" ? "Reopen" : "Mark complete", `data-toggle="${item.id}"`,
        "primary", item.state === "done" ? "undo-2" : "check")}</div>`;
}
