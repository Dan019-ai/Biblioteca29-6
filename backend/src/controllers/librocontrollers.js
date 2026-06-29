const { sql, getConnection } = require("../config/db");

async function probarConexion(req, res) {
  try {
    const pool = await getConnection();
    const resultado = await pool.request().query("SELECT 1 AS ok");
    res.json({ ok: true, mensaje: "Conexión correcta con SQL Server", resultado: resultado.recordset });
  } catch (error) {
    res.status(500).json({ ok: false, mensaje: "No se pudo conectar con SQL Server", error: error.message });
  }
}

async function obtenerLibros(req, res) {
  try {
    const pool = await getConnection();
    const resultado = await pool.request().query(`
      SELECT Id AS id, Titulo AS nombre, Autor AS autor, Disponibilidad AS disponibilidad
      FROM Libros
      ORDER BY Id DESC
    `);
    res.json(resultado.recordset);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener libros", error: error.message });
  }
}

async function crearLibro(req, res) {
  try {
    const {  titulo, autor, disponibilidad } = req.body;

    if (!titulo || !autor || disponibilidad === undefined ) {
      return res.status(400).json({ mensaje: "Debe completar todos los datos" });
    }

    const pool = await getConnection();
    const resultado = await pool.request()
      .input("titulo", sql.NVarChar(100), titulo)
      .input("autor", sql.NVarChar(50), autor)
      .input("disponibilidad", sql.Bit, disponibilidad === true || disponibilidad === "true")
      .query(`
        INSERT INTO Libros (Titulo, Autor, Disponibilidad)
        OUTPUT INSERTED.Id AS id, INSERTED.Titulo AS titulo, INSERTED.Autor AS autor, INSERTED.Disponibilidad AS disponibilidad
        VALUES (@titulo, @autor, @disponibilidad)
      `);

    res.status(201).json({ mensaje: "Libro guardado correctamente", libro: resultado.recordset[0] });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al guardar libro", error: error.message });
  }
}

async function eliminarLibro(req, res) {
  try {
    const { id } = req.params;
    const pool = await getConnection();

    const resultado = await pool.request()
      .input("id", sql.Int, Number(id))
      .query("DELETE FROM Libros WHERE Id = @id");
    
    if (resultado.rowsAffected[0] === 0) {
      return res.status(404).json({ mensaje: "Libro no encontrado" });
    }

    res.json({ mensaje: "Libro eliminado correctamente" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar libro", error: error.message });
  }
}

module.exports = { probarConexion, obtenerLibros, crearLibro, eliminarLibro  };
