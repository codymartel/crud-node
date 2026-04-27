const express = require("express");
const app = express();
const db = require("./db");
const cors = require("cors");

app.use(cors());
app.use(express.json());

/* ================= CRUD CLIENTES ================= */

// LEER (GET) - Sin esto el HTML no puede mostrar la tabla
app.get("/clientes", (req, res) => {
    db.query("SELECT * FROM clientes", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GUARDAR (POST)
app.post("/clientes", (req, res) => {
    const { nombre, numero, gmail } = req.body;
    if (!nombre || !numero) return res.status(400).json({ error: "Faltan datos" });

    db.query("INSERT INTO clientes (nombre, numero, gmail) VALUES (?, ?, ?)",
        [nombre, numero, gmail],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Cliente agregado", id: result.insertId });
        });
});

// ACTUALIZAR (PUT) - Para el botón de editar
app.put("/clientes/:id", (req, res) => {
    const { nombre, numero, gmail } = req.body;
    const { id } = req.params;
    db.query("UPDATE clientes SET nombre=?, numero=?, gmail=? WHERE id_cliente=?",
        [nombre, numero, gmail, id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Cliente actualizado" });
        });
});

// BORRAR (DELETE) - Para el botón de eliminar
app.delete("/clientes/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM clientes WHERE id_cliente = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Cliente eliminado" });
    });
});

/* ================= CRUD PRODUCTOS ================= */

// LEER PRODUCTOS
app.get("/productos", (req, res) => {
    db.query("SELECT * FROM productos", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

// GUARDAR PRODUCTO
app.post("/productos", (req, res) => {
    const { nombre, precio, stock } = req.body;
    db.query("INSERT INTO productos (nombre, precio, stock) VALUES (?, ?, ?)",
        [nombre, precio, stock],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Producto agregado" });
        });
});

// ACTUALIZAR PRODUCTO
app.put("/productos/:id", (req, res) => {
    const { nombre, precio, stock } = req.body;
    const { id } = req.params;
    db.query("UPDATE productos SET nombre=?, precio=?, stock=? WHERE id_producto=?",
        [nombre, precio, stock, id],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Producto actualizado" });
        });
});

// BORRAR PRODUCTO
app.delete("/productos/:id", (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM productos WHERE id_producto = ?", [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Producto eliminado" });
    });
});

/* ================= CRUD TIENDAS (AGREGADO) ================= */

app.get("/tiendas", (req, res) => {
    db.query("SELECT * FROM tiendas_tiendas", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.post("/tiendas", (req, res) => {
    const { nombre, direccion } = req.body;
    db.query("INSERT INTO tiendas_tiendas (nombre, direccion) VALUES (?, ?)", [nombre, direccion], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Tienda agregada" });
    });
});

app.put("/tiendas/:id", (req, res) => {
    const { nombre, direccion } = req.body;
    db.query("UPDATE tiendas_tiendas SET nombre=?, direccion=? WHERE id_tienda=?", [nombre, direccion, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Tienda actualizada" });
    });
});

app.delete("/tiendas/:id", (req, res) => {
    db.query("DELETE FROM tiendas_tiendas WHERE id_tienda=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Tienda eliminada" });
    });
});

/* ================= CRUD CATEGORIAS (AGREGADO) ================= */

app.get("/categorias", (req, res) => {
    db.query("SELECT * FROM tiendas_categorias", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.post("/categorias", (req, res) => {
    const { nombre } = req.body;
    db.query("INSERT INTO tiendas_categorias (nombre) VALUES (?)", [nombre], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Categoría agregada" });
    });
});

app.put("/categorias/:id", (req, res) => {
    const { nombre } = req.body;
    db.query("UPDATE tiendas_categorias SET nombre=? WHERE id_categoria=?", [nombre, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Categoría actualizada" });
    });
});

app.delete("/categorias/:id", (req, res) => {
    db.query("DELETE FROM tiendas_categorias WHERE id_categoria=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Categoría eliminada" });
    });
});

/* ================= CRUD PEDIDOS (AGREGADO) ================= */

app.get("/pedidos", (req, res) => {
    db.query("SELECT * FROM tiendas_pedidos", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.post("/pedidos", (req, res) => {
    const { id_cliente, fecha } = req.body;
    db.query("INSERT INTO tiendas_pedidos (id_cliente, fecha) VALUES (?, ?)", [id_cliente, fecha], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Pedido agregado" });
    });
});

app.put("/pedidos/:id", (req, res) => {
    const { id_cliente, fecha } = req.body;
    db.query("UPDATE tiendas_pedidos SET id_cliente=?, fecha=? WHERE id_pedido=?", [id_cliente, fecha, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Pedido actualizado" });
    });
});

app.delete("/pedidos/:id", (req, res) => {
    db.query("DELETE FROM tiendas_pedidos WHERE id_pedido=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Pedido eliminado" });
    });
});

/* ================= CRUD QUEJAS (AGREGADO) ================= */

app.get("/quejas", (req, res) => {
    db.query("SELECT * FROM tiendas_quejas", (err, result) => {
        if (err) return res.status(500).json(err);
        res.json(result);
    });
});

app.post("/quejas", (req, res) => {
    const { id_cliente, descripcion, fecha } = req.body;
    db.query("INSERT INTO tiendas_quejas (id_cliente, descripcion, fecha) VALUES (?, ?, ?)", [id_cliente, descripcion, fecha], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Queja agregada" });
    });
});

app.put("/quejas/:id", (req, res) => {
    const { id_cliente, descripcion, fecha } = req.body;
    db.query("UPDATE tiendas_quejas SET id_cliente=?, descripcion=?, fecha=? WHERE id_queja=?", [id_cliente, descripcion, fecha, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Queja actualizada" });
    });
});

app.delete("/quejas/:id", (req, res) => {
    db.query("DELETE FROM tiendas_quejas WHERE id_queja=?", [req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Queja eliminada" });
    });
});

/* ================= INICIO DEL SERVIDOR ================= */

app.listen(3000, () => {
    console.log("🚀 Servidor corriendo en http://localhost:3000");
});