// A fixed morning keeps the demo consistent across time zones.
export const today = "Monday, May 11, 2026";
export const apps = {
  projects: { name: "Projects", icon: "folder-kanban" },
  clients:  { name: "Clients",  icon: "users" },
  finance:  { name: "Finance",  icon: "wallet" },
  hiring:   { name: "Hiring",   icon: "briefcase-business" },
  sales:    { name: "Sales",    icon: "chart-no-axes-combined" },
};

export const roles = {
  lead: { name: "Maya Chen", title: "Studio lead", initials: "MC", access: Object.keys(apps) },
  editor: { name: "Leo Park", title: "Editor", initials: "LP", access: ["projects", "clients"] },
};

export const clients = {
  bloom: {
    name: "Bloom Skincare", contact: "Nina Patel", role: "Marketing director",
    quote: "Can we see the revised cut and confirm Friday’s launch on our call?",
    received: "9:42 AM", next: "10:00 AM", length: 30, subject: "Launch review",
  },
  north: {
    name: "Northwind", contact: "James Liu", role: "Brand lead",
    quote: "The new positioning works for us. Could you walk us through the rollout?",
    received: "9:18 AM", next: "2:00 PM", length: 45, subject: "Brand rollout",
  },
  kilo: {
    name: "Kestrel Motors", contact: "Aria Singh", role: "Creative director",
    quote: "Please keep the city shots in the final edit. We’ll send the new logo today.",
    received: "8:35 AM", next: "4:30 PM", length: 30, subject: "EV film check-in",
  },
};

// Each item is the same record on Home, in its app and in the client brief.
export const work = [
  {
    id: "cut", app: "projects", client: "bloom", title: "Share the revised campaign cut",
    state: "us", due: "10:00 AM", owner: "Leo Park",
    note: "The 30-second film is ready for review. Version 3 opens on the product and uses the shorter end card.",
    ask: "Show cut v3 and agree on final edits.",
  },
  {
    id: "balance", app: "finance", client: "north", title: "Confirm payment for invoice #1042",
    state: "client", due: "10:30 AM", owner: "Maya Chen",
    note: "The $4,800 production balance was due on May 8. James has the invoice and is checking with accounts payable.",
    ask: "Ask James for a payment date for #1042.",
  },
  {
    id: "plan", app: "clients", client: "bloom", title: "Approve Friday’s launch schedule",
    state: "client", due: "11:00 AM", owner: "Nina Patel",
    note: "The proposed launch is Friday, May 15 at 9 AM. The studio needs written approval before scheduling the posts.",
    ask: "Get Nina’s sign-off on Friday at 9 AM.",
  },
  {
    id: "motion", app: "hiring", client: "bloom", title: "Review motion designer shortlist",
    state: "us", due: "11:30 AM", owner: "Maya Chen",
    note: "Two freelancers are available for the launch animations. Select one for a two-day booking starting Wednesday.",
    ask: "Confirm whether two days of motion support are enough.",
  },
  {
    id: "estimate", app: "sales", client: "kilo", title: "Send the EV campaign proposal",
    state: "us", due: "12:00 PM", owner: "Maya Chen",
    note: "The $18,500 proposal covers one hero film and three social edits. Usage outside social is quoted separately.",
    ask: "Check which channels need usage rights.",
  },
  {
    id: "logo", app: "clients", client: "kilo", title: "Supply the approved logo files",
    state: "client", due: "1:00 PM", owner: "Aria Singh",
    note: "The outro still uses the old badge. Aria will share a vector logo and a white version for dark backgrounds.",
    ask: "Check delivery of both logo variants.",
  },
  {
    id: "boards", app: "projects", client: "north", title: "Prepare rollout storyboards",
    state: "us", due: "2:00 PM", owner: "Leo Park",
    note: "Three scenes have been sketched. Add the new positioning line to the last frame before the brand review.",
    ask: "Walk James through the three rollout scenes.",
  },
  {
    id: "deposit", app: "finance", client: "bloom", title: "Issue the production invoice",
    state: "us", due: "3:00 PM", owner: "Maya Chen",
    note: "The $3,200 deposit is paid. The final $3,200 invoice needs Bloom’s purchase order number before sending.",
    ask: "Verify the purchase order number for the $3,200 balance.",
  },
  {
    id: "social", app: "sales", client: "bloom", title: "Decide on the social cutdown package",
    state: "client", due: "4:00 PM", owner: "Nina Patel",
    note: "The optional $1,200 package adds three vertical edits. Nina has the quote. Approval today keeps delivery on Friday.",
    ask: "Ask if Bloom wants the three vertical edits.",
  },
  {
    id: "city", app: "projects", client: "kilo", title: "Restore city shots in the EV film",
    state: "us", due: "4:30 PM", owner: "Leo Park",
    note: "Restore the downtown sequence between the tracking shot and the charging scene. Keep the running time under 60 seconds.",
    ask: "Review the restored downtown sequence.",
  },
  {
    id: "rollout", app: "clients", client: "north", title: "Send rollout meeting notes",
    state: "us", due: "May 12", owner: "Maya Chen", later: true,
    note: "Summarize the rollout order, key dates and asset owners after today’s workshop.",
    ask: "Confirm who receives the rollout notes.",
  },
  {
    id: "voice", app: "hiring", client: "north", title: "Select a voice artist",
    state: "client", due: "May 12", owner: "James Liu", later: true,
    note: "James has two voice samples. The recording session is tentatively held for Thursday morning.",
    ask: "Get a first choice and backup for voiceover.",
  },
  {
    id: "renewal", app: "sales", client: "north", title: "Prepare the summer retainer",
    state: "us", due: "May 14", owner: "Maya Chen", later: true,
    note: "The current agreement ends May 31. Prepare a renewal for two films per month at $9,000.",
    ask: "Check the monthly film count for summer.",
  },
  {
    id: "location", app: "finance", client: "kilo", title: "Clear the location fee",
    state: "client", due: "May 12", owner: "Aria Singh", later: true,
    note: "The city permit costs $750. Kestrel needs to approve the fee before the studio books the location.",
    ask: "Request approval for the $750 city permit.",
  },
  {
    id: "driver", app: "hiring", client: "kilo", title: "Book a precision driver",
    state: "us", due: "May 13", owner: "Maya Chen", later: true,
    note: "A driver is on hold for the May 21 pickup shoot. Confirm the route and driver availability before booking.",
    ask: "Verify the May 21 pickup shoot date.",
  },
];

export const schedule = [
  { client: "bloom", app: "clients" },
  { app: "hiring", subject: "Shortlist review", next: "11:30 AM", length: 30, item: "motion" },
  { client: "north", app: "clients" },
  { client: "kilo", app: "clients" },
];

export function workspace(role, states = {}) {
  const allowed = roles[role].access;
  const items = work.filter(item => allowed.includes(item.app)).map(item => ({
    ...item, state: states[item.id] || item.state,
  }));
  const events = schedule.filter(e => allowed.includes(e.app))
    .map(e => ({ ...clients[e.client], ...e }));
  return { allowed, items, events };
}

export function briefText(id, items) {
  const c = clients[id];
  const lines = items.filter(item => item.client === id).map(item =>
    `${apps[item.app].name} · ${stateNames[item.state]} · ${item.due}\n${item.title}. ${item.note}${item.state === "done" ? "" : "\n" + item.ask}`);
  return [`${c.name} · ${c.subject} · ${today} · ${c.next}`,
    `${c.contact} (${c.received}) “${c.quote}”`, ...lines].join("\n\n");
}

export const stateNames = { us: "Waiting on us", client: "Waiting on client", done: "Completed" };
