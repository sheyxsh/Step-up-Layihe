const express = require('express');
const { Pool } = require('pg');
const path = require('path');
const app = express();

// PostgreSQL bağlantısı (Bura öz şifrəni yaz)
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'stepup_db',
  password: '1234', 
  port: 5432,
});

app.use(express.json());

// Brauzerə index.html faylını göndərmək üçün
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Formdan gələn mesajı bazaya yazan hissə
app.post('/send-message', async (req, res) => {
    const { full_name, email, message_content } = req.body;
    try {
        await pool.query(
            'INSERT INTO messages (full_name, email, message_content) VALUES ($1, $2, $3)',
            [full_name, email, message_content]
        );
        res.status(200).send('Uğurlu!');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server xətası!');
    }
});

app.listen(3000, () => {
  console.log('Server 3000-ci portda hazırdır!');
});