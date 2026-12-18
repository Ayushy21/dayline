import { test } from "node:test";
import assert from "node:assert/strict";
import { apps, clients, workspace, briefText } from "../model.mjs";

test("all five apps are represented today and in every client brief", () => {
  const { items } = workspace("lead");
  assert.equal(new Set(items.map(i => i.id)).size, items.length);
  for (const subset of [items.filter(i => !i.later), ...Object.keys(clients).map(id => items.filter(i => i.client === id))]) {
    assert.deepEqual(new Set(subset.map(i => i.app)), new Set(Object.keys(apps)));
  }
});

test("the editor only sees two apps, including events and copied briefs", () => {
  const { items, events } = workspace("editor");
  assert.equal(items.length, 6);
  assert.equal(events.length, 3);
  assert.doesNotMatch(briefText("bloom", items), /Finance|Hiring|Sales|3,200/);
});

test("completion updates the shared record without changing the sample", () => {
  const changed = workspace("lead", { cut: "done" }).items;
  assert.match(briefText("bloom", changed), /Projects · Completed/);
  assert.equal(workspace("lead").items[0].state, "us");
});
