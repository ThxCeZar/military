import dotenv from "dotenv";
import nodemailer from "nodemailer";
import path from "path";
import { fileURLToPath } from "url";

// 🔽 Resolver la ruta absoluta al .env en la raíz
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });


const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'thecesargamer39@gmail.com',
    pass: 'hjiyccszwgtezplz',
  },
});


// Función exportable
export async function enviarCorreo(email, subject, message) {
  try {
    const info = await transporter.sendMail({
      from: `"EJC Proyecto" <${process.env.SMTP_USER}>`,
      to: email,
      subject: subject || "Prueba con Gmail SMTP 🚀",
      text: message || "Hola! Esto es una prueba desde Gmail en Render.",
      html: `<strong>${message || "Hola! Esto es una prueba desde Gmail en Render."}</strong>`,
    });

    console.log("✅ Mensaje enviado:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Error al enviar correo:", error);
    throw error;
  }
}