// server.js
import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import bodyParser from "body-parser";

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

const PORT = 5000;
const SECRET_KEY = "mysecretkey";

// Simulasi database (sementara)
let users = [];
let items = [];

// --- REGISTER ---
app.post("/api/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password)
    return res.status(400).json({ message: "Semua field wajib diisi!" });

  const existingUser = users.find((u) => u.email === email);
  if (existingUser)
    return res.status(400).json({ message: "Email sudah terdaftar" });

  const hashedPassword = bcrypt.hashSync(password, 8);
  const newUser = { id: Date.now(), name, email, password: hashedPassword };
  users.push(newUser);
  res.status(201).json({ message: "Registrasi berhasil!" });
});

// --- LOGIN ---
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email);
  if (!user) return res.status(400).json({ message: "User tidak ditemukan" });

  const validPassword = bcrypt.compareSync(password, user.password);
  if (!validPassword)
    return res.status(401).json({ message: "Password salah" });

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, {
    expiresIn: "1h",
  });

  res.json({ token });
});

// --- Middleware Autentikasi ---
function verifyToken(req, res, next) {
  const bearerHeader = req.headers["authorization"];
  if (!bearerHeader)
    return res.status(403).json({ message: "Token tidak ada" });

  const token = bearerHeader.split(" ")[1];
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Token tidak valid" });
    req.user = decoded;
    next();
  });
}

// --- CRUD ITEMS ---
app.get("/api/items", verifyToken, (req, res) => {
  res.json(items);
});

app.post("/api/items", verifyToken, (req, res) => {
  const { title, description } = req.body;
  const newItem = { id: Date.now(), title, description };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.put("/api/items/:id", verifyToken, (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const index = items.findIndex((i) => i.id == id);
  if (index === -1)
    return res.status(404).json({ message: "Item tidak ditemukan" });
  items[index] = { ...items[index], title, description };
  res.json(items[index]);
});

app.delete("/api/items/:id", verifyToken, (req, res) => {
  const { id } = req.params;
  items = items.filter((i) => i.id != id);
  res.json({ message: "Item dihapus" });
});

// --- START SERVER ---
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
