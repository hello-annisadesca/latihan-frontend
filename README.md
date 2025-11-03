# 💻 Latihan Frontend — CRUD & Autentikasi dengan React.js

Project ini dibuat untuk memenuhi **Tugas Frontend: CRUD dan Autentikasi dengan React.js**.  
Aplikasi ini memiliki fitur **register, login, dashboard, dan CRUD (Create, Read, Update, Delete) data** dengan sistem autentikasi menggunakan **JWT (JSON Web Token)**.

---

## 🎯 Tujuan
Membangun aplikasi web sederhana dengan **login**, **register**, dan **CRUD** menggunakan **React.js** dan **Express.js** sebagai backend API.

---

## 🧠 Teknologi yang Digunakan
1. React.js
2. Axios
3. React Router DOM
4. React-Bootstrap
5. SweetAlert2
6. Express.js
7. JWT (JSON Web Token)

---
## 💡 Cuplikan Kode
### 🔐 Register
```javascript
await api.post('/auth/register', form);
```
### 🔑 Login
```javascript
const res = await api.post('/auth/login', form);
localStorage.setItem('token', res.data.token);
```
### CRUD (Dashboard)
```javascript
const res = await api.get('/items', {
  headers: { Authorization: `Bearer ${token}` },
});
```
## ✅ Kesimpulan
Aplikasi ini berhasil:
- Menampilkan fitur register, login, dan logout
- Mengamankan route dengan JWT dan PrivateRoute
- Menjalankan operasi CRUD (Create, Read, Update, Delete)
- Menggunakan modal dan SweetAlert untuk pengalaman pengguna yang baik
- Tampil dengan UI rapi menggunakan React-Bootstrap
---

## 🧾 Cara Menjalankan Project

### Clone repository
```
git clone https://github.com/USERNAME/latihan-frontend.git
cd latihan-frontend
```
### Install dependencies
``` npm install ```

### Jalankan aplikasi
``` npm start ```

Aplikasi akan berjalan di http://localhost:3000 🚀



