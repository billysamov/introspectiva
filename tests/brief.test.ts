import assert from "node:assert/strict";
import { test } from "node:test";
import { BRIEF_FEATURES, buildBriefMessage, createBrief, validateBriefStep } from "../lib/contact-brief.ts";
import { validateContact } from "../lib/contact.ts";

test("brief prevents advancing without a business, an offer, a service and a goal", () => {
  const values = createBrief();
  assert.deepEqual(Object.keys(validateBriefStep(values, 0)), ["company", "business"]);
  assert.deepEqual(Object.keys(validateBriefStep(values, 1)), ["service", "goal"]);
  Object.assign(values, { company: "Taller de prueba", business: "Fabricamos muebles a medida para oficinas.", service: "sistema", goal: "Ordenar los pedidos que hoy están en varios archivos." });
  assert.deepEqual(validateBriefStep(values, 0), {});
  assert.deepEqual(validateBriefStep(values, 1), {});
  assert.deepEqual(validateBriefStep(values, 2), {});
});

test("brief retains structured answers and is accepted by the existing contact validation", () => {
  const values = { ...createBrief("sistema"), company: "Taller de prueba", business: "Fabricamos muebles a medida para oficinas.", goal: "Ordenar pedidos y asignar responsables.", details: "Cuatro personas registran pedidos y coordinan entregas.", requirements: ["Clientes y pedidos", "Roles y permisos", "Compra y pago online"] };
  const message = buildBriefMessage(values);
  assert.ok(message.includes("Cuatro personas"));
  assert.ok(message.includes("Clientes y pedidos, Roles y permisos"));
  assert.ok(!message.includes("Compra y pago online"));
  assert.ok(!message.includes("Referencias:"));
  assert.equal(validateContact({ name: "Persona de prueba", email: "prueba@example.com", service: values.service, company: values.company, budget: values.budget, message, consent: true, website: "" }).success, true);
});

test("maximum UI answer lengths fit the database message limit", () => {
  const values = { ...createBrief("ecommerce"), company: "ñ".repeat(120), business: "a".repeat(300), audience: "a".repeat(200), currentUrl: "a".repeat(200), goal: "a".repeat(350), situation: "a".repeat(350), requirements: BRIEF_FEATURES.ecommerce, details: "a".repeat(350), materials: "a".repeat(80), deadline: "a".repeat(60), budget: "a".repeat(80), references: "a".repeat(250) };
  const message = buildBriefMessage(values);
  assert.ok(message.length < 4000, String(message.length));
  assert.ok(new TextEncoder().encode(JSON.stringify({ message })).byteLength < 16384);
});
