import express from 'express';
const app = express();
import cors from 'cors';
import mysql from 'mysql2';

app.use(cors({
  origin: 'http://localhost:3001',  // địa chỉ frontend của bạn
  credentials: true                 // nếu có cookie/session
}));

app.use(express.json());
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',        // mặc định của XAMPP
  password: '',         // thường để trống
  database: 'billard_storage', // sửa thành tên database của bạn
  port: 3306            // port XAMPP MySQL
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to the database:', err);
    return;
  }
  console.log('Connected to the MySQL database.');
});

app.get('/products', (req, res) => { 
  const sql = 'SELECT * FROM products';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching products:', err);
      res.status(500).json({ error: 'Internal Server Error' });
      return;
    }
    res.json(results);
  });
});

app.get('/api/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/inventory', (req, res) => {
  // Sample inventory data
  const inventory = [
    { product_id: 1, name: 'Product A',type: '1', price:'10000', quantity: 100,coupon_name: 'giam 30%' },
    { id: 2, name: 'Product B', quantity: 200 },
  ];
  res.json(inventory);
  res.send(inventory);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});