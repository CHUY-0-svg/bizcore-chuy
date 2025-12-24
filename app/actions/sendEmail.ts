"use server";
import { Resend } from "resend";

const resend = new Resend("re_5S7r6A37_cp5iru3qEwQS8xBKd2rkfpSi"); // Consíguela gratis en resend.com

export async function sendEmail(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const service = formData.get("service");

  try {
    await resend.emails.send({
      from: "BizCore <onboarding@resend.dev>", // Al principio usa este de prueba
      to: "castillojesus.1700@gmail.com", // Tu correo donde quieres recibir los pedidos
      subject: "NUEVO PEDIDO DE AUDITORÍA - BIZCORE",
      html: `
        <h1>Nuevo Cliente Interesado</h1>
        <p><strong>Nombre:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Servicio:</strong> ${service}</p>
      `
    });
    return { success: true };
  } catch (error) {
    return { success: false };
  }
}