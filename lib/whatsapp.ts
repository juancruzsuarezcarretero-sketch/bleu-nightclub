export function whatsappUrl(numero: string, message?: string): string {
  const base = `https://wa.me/${numero}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildContactWhatsAppMessage(data: {
  nombre: string;
  motivo: string;
  mensaje: string;
  telefono?: string;
}): string {
  return [
    "Hola! Les escribo desde la web:",
    `Nombre: ${data.nombre}`,
    `Motivo: ${data.motivo}`,
    ...(data.telefono?.trim() ? [`Teléfono: ${data.telefono.trim()}`] : []),
    data.mensaje.trim(),
  ].join("\n");
}

export function buildReservationWhatsAppMessage(data: {
  sector: string;
  evento?: string;
  nombre: string;
  fecha: string;
  personas: number;
  price: string;
  mensaje?: string;
}): string {
  const lines = [
    "Hola! Quiero hacer una reserva:",
    ...(data.evento ? [`🎉 Noche: ${data.evento}`] : []),
    `📍 Sector: ${data.sector}`,
    `👤 Nombre: ${data.nombre}`,
    `📅 Fecha: ${data.fecha}`,
    `👥 Personas: ${data.personas}`,
    `💰 Precio: ${data.price}`,
  ];
  if (data.mensaje?.trim()) {
    lines.push(`📝 ${data.mensaje.trim()}`);
  }
  return lines.join("\n");
}
