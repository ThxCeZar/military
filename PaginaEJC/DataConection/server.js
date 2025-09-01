/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//
//    EJECUCIONES BASICAS DE SEGURIDAD
//
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//                                                              LIBRERIAS
/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

import express from 'express';
import config from './connection.js';  
import crypto from 'crypto';
import bodyParser from 'body-parser';
import mysql from 'mysql2/promise';
import CryptoJS from 'crypto-js';
import multer from "multer"; // middleware para manejar archivos
import cors from "cors";
import fs from 'fs';
import path from 'path';

const clave = process.env.ENCRYPTION_KEY; 
const app = express();
app.use(bodyParser.json());
app.use(cors()); // Permitir frontend

const upload = multer({ dest: "uploads/" }); // Temp folder para fotos

const pool = mysql.createPool(config);

// Función encriptar
function encriptar(texto, clave) {
  return CryptoJS.AES.encrypt(texto, clave).toString();
}

// Función desencriptar
function desencriptar(textoEncriptado, clave) {
  try {
    const bytes = CryptoJS.AES.decrypt(textoEncriptado, clave);
    const texto = bytes.toString(CryptoJS.enc.Utf8);
    if (!texto) throw new Error('Desencriptación fallida');
    return texto;
  } catch (error) {
    console.error('Error al desencriptar:', error.message);
    return null;
  }
}

// Endpoint: Listar grados (desencriptados)
app.get("/api/grados", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT idGrado, NombreGrado FROM grado ORDER BY NombreGrado ASC");
    const decrypted = rows.map(row => ({
      id: row.idGrado,
      nombre: desencriptar(row.NombreGrado, clave) || 'Error desencriptando'
    }));
    res.json(decrypted);
  } catch (err) {
    res.status(500).json({ error: "Error fetching grados" });
  }
});

// Endpoint: Listar brigadas (desencriptados)
app.get("/api/brigadas", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT idBrigada, NombreBrigada FROM brigada ORDER BY NombreBrigada ASC");
    const decrypted = rows.map(row => ({
      id: row.idBrigada,
      nombre: desencriptar(row.NombreBrigada, clave) || 'Error desencriptando'
    }));
    res.json(decrypted);
  } catch (err) {
    res.status(500).json({ error: "Error fetching brigadas" });
  }
});

// Endpoint: Listar unidades (desencriptados)
app.get("/api/unidades", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT idUnidad, NombreUnidad FROM unidad ORDER BY NombreUnidad ASC");
    const decrypted = rows.map(row => ({
      id: row.idUnidad,
      nombre: desencriptar(row.NombreUnidad, clave) || 'Error desencriptando'
    }));
    res.json(decrypted);
  } catch (err) {
    res.status(500).json({ error: "Error fetching unidades" });
  }
});

// Endpoint: Crear usuario
app.post("/api/usuarios", upload.single("foto"), async (req, res) => {
  try {
    const { cedula, apellidos, nombres, gradoId, brigadaId, unidadId, correo } = req.body;
    if (!cedula || !apellidos || !nombres || !gradoId || !brigadaId || !unidadId || !correo || !req.file) {
      return res.status(400).json({ error: "Todos los campos son obligatorios, incluyendo foto" });
    }

    // Validaciones
    if (cedula.length < 8 || cedula.length > 10 || isNaN(cedula)) return res.status(400).json({ error: "Cédula inválida (8-10 dígitos)" });
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regexCorreo.test(correo)) return res.status(400).json({ error: "Correo inválido" });

    // Check unique cedula
    const [existing] = await pool.query("SELECT CedulaUsuarioMilitar FROM usuariomilitar WHERE CedulaUsuarioMilitar = ?", [cedula]);
    if (existing.length > 0) return res.status(400).json({ error: "Cédula ya existe" });

    // Encriptar
    const encApellidos = encriptar(apellidos, clave);
    const encNombres = encriptar(nombres, clave);
    const encCorreo = encriptar(correo, clave);

    // Foto como buffer
    const fotoBuffer = fs.readFileSync(req.file.path);

    const sql = `
      INSERT INTO usuariomilitar 
      (CedulaUsuarioMilitar, ApellidoUsuarioMilitar, NombresUsuarios, CorreoUsuarioMilitar, FotoUsuarioMilitar, EstadoInterno, EstadoUsuario, Grado_idGrado, brigada_idBrigada, unidad_idUnidad)
      VALUES (?, ?, ?, ?, ?, 1, 1, ?, ?, ?)
    `;
    await pool.execute(sql, [cedula, encApellidos, encNombres, encCorreo, fotoBuffer, gradoId, brigadaId, unidadId]);

    fs.unlinkSync(req.file.path); // Limpiar temp
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error creando usuario" });
  }
});

// Endpoint: Listar usuarios con filtros
app.get("/api/usuarios", async (req, res) => {
  try {
    const { grado, brigada, unidad, cedula } = req.query;
    let sql = `
      SELECT u.CedulaUsuarioMilitar, u.ApellidoUsuarioMilitar, u.NombresUsuarios, u.CorreoUsuarioMilitar,
             g.NombreGrado, b.NombreBrigada, un.NombreUnidad
      FROM usuariomilitar u
      JOIN grado g ON u.Grado_idGrado = g.idGrado
      JOIN brigada b ON u.brigada_idBrigada = b.idBrigada
      JOIN unidad un ON u.unidad_idUnidad = un.idUnidad
      WHERE 1=1
    `;
    const params = [];

    if (grado) {
      sql += " AND g.NombreGrado = ?";
      params.push(encriptar(grado, clave));
    }
    if (brigada) {
      sql += " AND b.NombreBrigada = ?";
      params.push(encriptar(brigada, clave));
    }
    if (unidad) {
      sql += " AND un.NombreUnidad = ?";
      params.push(encriptar(unidad, clave));
    }
    if (cedula) {
      sql += " AND u.CedulaUsuarioMilitar LIKE ?";
      params.push(`${cedula}%`);
    }

    sql += " ORDER BY u.ApellidoUsuarioMilitar DESC";

    const [rows] = await pool.query(sql, params);
    const decrypted = rows.map(row => ({
      cedula: row.CedulaUsuarioMilitar,
      apellidos: desencriptar(row.ApellidoUsuarioMilitar, clave) || 'Error',
      nombres: desencriptar(row.NombresUsuarios, clave) || 'Error',
      correo: desencriptar(row.CorreoUsuarioMilitar, clave) || 'Error',
      grado: desencriptar(row.NombreGrado, clave) || 'Error',
      brigada: desencriptar(row.NombreBrigada, clave) || 'Error',
      unidad: desencriptar(row.NombreUnidad, clave) || 'Error'
    }));
    res.json(decrypted);
  } catch (err) {
    res.status(500).json({ error: "Error listing usuarios" });
  }
});

// Endpoint: Obtener usuario por cedula (para edit, con foto base64)
app.get("/api/usuarios/:cedula", async (req, res) => {
  try {
    const { cedula } = req.params;
    const sql = `
      SELECT u.CedulaUsuarioMilitar, u.ApellidoUsuarioMilitar, u.NombresUsuarios, u.CorreoUsuarioMilitar, u.FotoUsuarioMilitar,
             u.Grado_idGrado, u.brigada_idBrigada, u.unidad_idUnidad,
             g.NombreGrado, b.NombreBrigada, un.NombreUnidad
      FROM usuariomilitar u
      JOIN grado g ON u.Grado_idGrado = g.idGrado
      JOIN brigada b ON u.brigada_idBrigada = b.idBrigada
      JOIN unidad un ON u.unidad_idUnidad = un.idUnidad
      WHERE u.CedulaUsuarioMilitar = ?
    `;
    const [rows] = await pool.query(sql, [cedula]);
    if (rows.length === 0) return res.status(404).json({ error: "Usuario no encontrado" });

    const row = rows[0];
    const user = {
      cedula: row.CedulaUsuarioMilitar,
      apellidos: desencriptar(row.ApellidoUsuarioMilitar, clave),
      nombres: desencriptar(row.NombresUsuarios, clave),
      correo: desencriptar(row.CorreoUsuarioMilitar, clave),
      gradoId: row.Grado_idGrado,
      brigadaId: row.brigada_idBrigada,
      unidadId: row.unidad_idUnidad,
      grado: desencriptar(row.NombreGrado, clave),
      brigada: desencriptar(row.NombreBrigada, clave),
      unidad: desencriptar(row.NombreUnidad, clave),
      photo: row.FotoUsuarioMilitar ? row.FotoUsuarioMilitar.toString('base64') : null
    };
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Error fetching usuario" });
  }
});

// Endpoint: Actualizar usuario
app.put("/api/usuarios/:cedula", upload.single("foto"), async (req, res) => {
  try {
    const { cedula: oldCedula } = req.params;
    const { apellidos, nombres, gradoId, brigadaId, unidadId, correo } = req.body;

    // Validaciones similares a create
    const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regexCorreo.test(correo)) return res.status(400).json({ error: "Correo inválido" });

    let sql = `
      UPDATE usuariomilitar SET 
      ApellidoUsuarioMilitar = ?, NombresUsuarios = ?, CorreoUsuarioMilitar = ?,
      Grado_idGrado = ?, brigada_idBrigada = ?, unidad_idUnidad = ?
    `;
    const params = [
      encriptar(apellidos, clave),
      encriptar(nombres, clave),
      encriptar(correo, clave),
      gradoId, brigadaId, unidadId
    ];

    if (req.file) {
      const fotoBuffer = fs.readFileSync(req.file.path);
      sql += ", FotoUsuarioMilitar = ?";
      params.push(fotoBuffer);
      fs.unlinkSync(req.file.path);
    }

    sql += " WHERE CedulaUsuarioMilitar = ?";
    params.push(oldCedula);

    await pool.execute(sql, params);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error actualizando usuario" });
  }
});

// Endpoint: Eliminar usuario
app.delete("/api/usuarios/:cedula", async (req, res) => {
  try {
    const { cedula } = req.params;
    await pool.execute("DELETE FROM usuariomilitar WHERE CedulaUsuarioMilitar = ?", [cedula]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Error eliminando usuario" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));