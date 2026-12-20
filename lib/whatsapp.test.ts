import { describe, expect, it } from "vitest";
import { buildContactWhatsAppMessage, buildReservationWhatsAppMessage } from "./whatsapp";
import { contactSchema } from "./validations";

describe("formulario de contacto", () => {
  const datos = { nombre: "Ana", motivo: "Prensa" as const, mensaje: "Quiero coordinar una nota" };
  it("valida solo con los campos que tiene el formulario", () => {
    expect(contactSchema.safeParse({ ...datos, telefono: "", website: "" }).success).toBe(true);
  });
  it("rechaza nombre o mensaje hechos solo de espacios", () => {
    expect(contactSchema.safeParse({ ...datos, mensaje: " ".repeat(12) }).success).toBe(false);
    expect(contactSchema.safeParse({ ...datos, nombre: "   " }).success).toBe(false);
  });
  it("arma el mensaje y omite el teléfono vacío", () => {
    const texto = buildContactWhatsAppMessage({ ...datos, telefono: " " });
    expect(texto).toContain("Motivo: Prensa");
    expect(texto).toContain("Quiero coordinar una nota");
    expect(texto).not.toContain("Teléfono");
  });
});

const base = { sector: "VIP Gold", nombre: "Ana", fecha: "2026-11-07", personas: 4, price: "$ 35.000" };

describe("buildReservationWhatsAppMessage", () => {
  it("incluye la noche elegida cuando la reserva viene de un evento", () => {
    expect(buildReservationWhatsAppMessage({ ...base, evento: "FISHER · VIE 20.06" })).toContain("🎉 Noche: FISHER · VIE 20.06");
  });
  it("sin evento no agrega la línea de noche", () => {
    expect(buildReservationWhatsAppMessage(base)).not.toContain("Noche");
  });
});
