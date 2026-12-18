import { roles, apps, clients, workspace, briefText } from "./model.mjs";
import { icon, brand, row, empty, input, designPage } from "./ui.mjs";
import { navigation, topBar, home, brief, appPage, detail, square } from "./views.mjs";

const $ = id => document.getElementById(id);
const dialog = $("dialog");
const smallScreen = matchMedia("(max-width: 930px)");
const roleFromUrl = () => new URLSearchParams(location.search).get("role") === "editor" ? "editor" : "lead";
const state = { role: roleFromUrl(), states: {}, checked: [], example: "today" };
try {
  const saved = JSON.parse(localStorage.getItem("dayline"));
  if (saved && Array.isArray(saved.checked)) {
    state.checked = saved.checked;
    state.states = Object.fromEntries(Object.entries(saved.states || {}).filter(([, value]) => value === "done"));
  }
} catch { /* Use in-memory state when storage is unavailable. */ }

function save() {
  const { states, checked } = state;
  try { localStorage.setItem("dayline", JSON.stringify({ states, checked })) } catch {}
}

let timer;
function notice(text) {
  clearTimeout(timer);
  $("notice").textContent = text;
  timer = setTimeout(() => { $("notice").textContent = "" }, 3200);
}

function update() {
  Object.assign(state, workspace(state.role, state.states));
}

function resetFilters() {
  state.tab = "all";
  state.filter = "";
  state.completed = false;
}

function renderMain() {
  const { route, client, items, example } = state;
  const page = route === "home" ? home(state) : route === "system" ?
    designPage(items[0], example) : client ? brief(state) : appPage(state);
  $("main").innerHTML = page;
  const resolved = document.querySelector(".resolved");
  if (resolved) resolved.ontoggle = () => { state.completed = resolved.open };
  if (route === "system") {
    $("example").value = state.query || "";
    filterSamples();
  }
}

function menu(open, restoreFocus = true) {
  $("rail").classList.toggle("open", open);
  $("rail").inert = smallScreen.matches && !open;
  $("page").inert = open;
  $("scrim").hidden = !open;
  const trigger = document.querySelector("[data-menu]");
  trigger.ariaExpanded = open;
  if (open) document.querySelector("[data-close-nav]").focus();
  else if (smallScreen.matches && restoreFocus) trigger.focus({ preventScroll: true });
}

function navigate() {
  state.role = roleFromUrl();
  update();
  resetFilters();
  const [route, id] = location.hash.slice(1).split("/");
  const valid = ["home", "system", ...state.allowed].includes(route);
  state.route = valid ? route : "home";
  state.client = route === "clients" && Object.hasOwn(clients, id) ? id : "";
  const canonical = "#" + state.route + (state.client ? "/" + state.client : "");
  if (location.hash !== canonical) history.replaceState(null, "", canonical);
  const title = clients[state.client]?.name || apps[state.route]?.name ||
    (state.route === "system" ? "Design system" : "Home");
  document.title = title + " · Dayline";
  if (dialog.open) dialog.close();
  $("rail").innerHTML = navigation(state);
  $("top").innerHTML = topBar(state);
  menu(false, false);
  renderMain();
  window.scrollTo(0, 0);
  $("main").focus({ preventScroll: true });
}

function search(query = "") {
  const matches = terms => query.toLowerCase().trim().split(/\s+/).every(q => terms.toLowerCase().includes(q));
  const links = Object.entries(clients).filter(([, c]) => matches([c.name, c.quote, c.contact].join(" ")))
    .map(([id, c]) => `<a href="#clients/${id}">${brand(id)}${c.name}<small>Client brief</small>${icon("arrow-right")}</a>`);
  const results = state.items.filter(i => matches([i.title, i.note, i.owner, clients[i.client].name, apps[i.app].name].join(" ")));
  $("matches").innerHTML = links.join("") + results.map(i => row(i)).join("") ||
    empty("No results", "Try a different client, app or task.");
}

function openSearch() {
  dialog.className = "finder";
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">Search workspace</h2>
    ${square("x", "Close", "data-close")}</div>
    ${input("query", "Search clients, tasks and people", "Search workspace")}
    <div id="matches"></div>`;
  search();
  dialog.showModal();
  $("query").focus();
}

function filterSamples() {
  const query = $("example").value.trim().toLowerCase();
  state.query = $("example").value;
  const group = $("example").closest(".samples");
  const specimens = [...group.children].slice(2);
  for (const el of specimens) el.hidden = !el.querySelector("h3").textContent.toLowerCase().includes(query);
  group.querySelector(".empty-result")?.remove();
  if (specimens.every(el => el.hidden)) group.insertAdjacentHTML("beforeend",
    `<div class="empty-result">${empty("No component matches", "Try “Card” or “Tabs”.")}</div>`);
}

async function copyBrief() {
  const text = briefText(state.client, state.items);
  try {
    await navigator.clipboard.writeText(text);
    notice("Call brief copied");
  } catch {
    dialog.className = "";
    dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">Copy brief</h2>
      ${square("x", "Close", "data-close")}</div><textarea aria-label="Call brief" readonly></textarea>`;
    const area = dialog.querySelector("textarea");
    area.value = text;
    dialog.showModal();
    area.select();
  }
}

function focusAfterRender(selector) {
  renderMain();
  document.querySelector(selector)?.focus({ preventScroll: true });
}

document.addEventListener("click", event => {
  if (event.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    return;
  }
  if (event.target === $("scrim")) return menu(false);
  const el = event.target.closest("a,button");
  if (!el) return;
  const data = el.dataset;
  if (el.tagName === "A") {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (dialog.open) dialog.close();
    if (el.hash === location.hash) navigate();
  } else if ("menu" in data) menu(true);
  else if ("closeNav" in data) menu(false);
  else if ("search" in data) openSearch();
  else if ("close" in data) dialog.close();
  else if ("copy" in data) copyBrief();
  else if (data.tab) {
    state[data.group === "example" ? "example" : "tab"] = data.tab;
    focusAfterRender(`[data-tab="${data.tab}"]`);
  } else if ("clear" in data) {
    resetFilters();
    focusAfterRender('[data-tab="all"]');
  } else if (data.item) {
    const item = state.items.find(i => i.id === data.item);
    dialog.className = "task";
    dialog.innerHTML = detail(item);
    if (!dialog.open) dialog.showModal();
    dialog.querySelector("[data-close]").focus();
    dialog.scrollTop = 0;
  } else if (data.toggle) {
    const id = data.toggle;
    const reopening = state.states[id] === "done";
    if (reopening) delete state.states[id];
    else state.states[id] = "done";
    save();
    update();
    dialog.close();
    renderMain();
    notice(reopening ? "Item reopened" : "Marked complete");
  }
});

document.addEventListener("change", ({ target }) => {
  if (target.id === "role") {
    const url = new URL(location.href);
    if (target.value === "lead") url.searchParams.delete("role");
    else url.searchParams.set("role", "editor");
    history.replaceState(null, "", url);
    navigate();
    notice(roles[state.role].title + " view · " + state.allowed.length + " apps");
  } else if (target.id === "filter") {
    state.filter = target.value;
    state.tab = "all";
    focusAfterRender("#filter");
  } else if (target.dataset.topic) {
    const id = target.dataset.topic;
    state.checked = state.checked.filter(key => key !== id);
    if (target.checked) state.checked.push(id);
    save();
    const topics = [...document.querySelectorAll("[data-topic]")];
    $("progress").textContent = topics.filter(t => t.checked).length + " of " + topics.length;
  }
});

document.addEventListener("input", ({ target }) => {
  if (target.id === "query") search(target.value);
  if (target.id === "example") filterSamples();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !$("scrim").hidden) menu(false);
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!dialog.open && $("scrim").hidden) openSearch();
  }
});
smallScreen.onchange = () => menu(false, false);
window.addEventListener("popstate", navigate);
navigate();
