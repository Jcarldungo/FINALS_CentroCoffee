const express = require('express');
const path = require('path');

const multer = require('multer');
const Product = require('./models/product');
const User = require('./models/user');
const Category = require('./models/category');
const Order = require('./models/order');
const Inquiry = require('./models/inquiry');

const app = express();
const port = 3000;

// --- Config ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

// --- DB Connection ---
const mongoose = require('mongoose');
const dbURI = 'mongodb+srv://CENTROCOFFEE:CENTROCOFFEE@cluster0.ih2urhc.mongodb.net/centro-cafe?retryWrites=true&w=majority&appName=Cluster0';
mongoose.connect(dbURI)
  .then(() => {
    console.log('Successfully connected to MongoDB!');
    app.listen(port, () => console.log(`Server is running on http://localhost:${port}`));
  })
  .catch((err) => console.log(err));

// --- Middleware ---
app.use(express.urlencoded({ extended: true })); 
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// --- Root Route ---
app.get('/', (req, res) => res.redirect('/admin'));

// ## API ROUTES ##

// --- Image Upload ---
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).send('No file uploaded.');
  res.json({ filePath: `/uploads/${req.file.filename}` });
});

// --- Category Routes ---
app.get('/api/categories', (req, res) => Category.find().then(d => res.json(d)).catch(e => res.status(500).json(e)));
app.post('/api/categories', (req, res) => new Category(req.body).save().then(d => res.status(201).json(d)).catch(e => res.status(400).json(e)));
app.put('/api/categories/:id', (req, res) => Category.findByIdAndUpdate(req.params.id, req.body, {new:true}).then(d => res.json(d)).catch(e => res.status(500).json(e)));
app.delete('/api/categories/:id', (req, res) => Category.findByIdAndDelete(req.params.id).then(() => res.json({ m: 'deleted' })).catch(e => res.status(500).json(e)));

// --- Product Routes ---
app.get('/api/products', (req, res) => Product.find().sort({createdAt:-1}).populate('category').then(d=>res.json(d)).catch(e=>res.status(500).json(e)));
app.get('/api/products/:id', (req, res) => Product.findById(req.params.id).populate('category').then(d=>res.json(d)).catch(e=>res.status(500).json(e)));
app.post('/api/products', (req, res) => new Product(req.body).save().then(d=>res.status(201).json(d)).catch(e=>res.status(400).json(e)));
app.put('/api/products/:id', (req, res) => Product.findByIdAndUpdate(req.params.id, req.body, {new:true}).then(d=>res.json(d)).catch(e=>res.status(500).json(e)));
app.delete('/api/products/:id', (req, res) => Product.findByIdAndDelete(req.params.id).then(()=>res.json({m:'deleted'})).catch(e=>res.status(500).json(e)));
app.post('/api/products/:id/rate', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    product.ratings.push(req.body.rating);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit rating' });
  }
});

// --- Order Routes ---
app.get('/api/orders', (req, res) => Order.find().sort({createdAt:-1}).populate('user').populate('items.productId').then(d=>res.json(d)).catch(e=>res.status(500).json(e)));
app.post('/api/orders', (req, res) => {
  const order = new Order({
    user: req.body.user,
    items: req.body.items,
    totalPrice: req.body.totalPrice,
    address: req.body.address
  });
  order.save()
    .then(result => res.status(201).json(result))
    .catch(err => {
      console.error("Order save error:", err);
      res.status(500).json({ error: 'Failed to create order' });
    });
});
app.put('/api/orders/:id', (req, res) => Order.findByIdAndUpdate(req.params.id, req.body, {new:true}).then(d=>res.json(d)).catch(e=>res.status(500).json(e)));
app.delete('/api/orders/:id', (req, res) => Order.findByIdAndDelete(req.params.id).then(()=>res.json({m:'deleted'})).catch(e=>res.status(500).json(e)));
app.get('/api/my-orders/:userId', (req, res) => Order.find({ user: req.params.userId }).sort({createdAt:-1}).then(d=>res.json(d)).catch(e=>res.status(500).json(e)));

// --- User Auth Routes ---
app.post('/api/signup', (req, res) => new User(req.body).save().then(d=>res.status(201).json(d)).catch(e=>res.status(400).json(e)));
app.post('/api/signin', (req, res) => {
  User.findOne({ username: req.body.username })
    .then(user => {
      if (!user) return res.status(404).json({ error: 'User not found.' });
      if (user.password !== req.body.password) return res.status(401).json({ error: 'Incorrect password.' });
      res.json({ message: 'Login successful!', user: { id: user._id, username: user.username } });
    })
    .catch(err => res.status(500).json(err));
});

// --- Inquiry Routes ---
app.get('/api/inquiries', (req, res) => Inquiry.find().sort({createdAt:-1}).then(d=>res.json(d)).catch(e=>res.status(500).json(e)));
app.post('/api/inquiries', (req, res) => new Inquiry(req.body).save().then(d=>res.status(201).json(d)).catch(e=>res.status(400).json(e)));
app.delete('/api/inquiries/:id', (req, res) => Inquiry.findByIdAndDelete(req.params.id).then(()=>res.json({m:'deleted'})).catch(e=>res.status(500).json(e)));

// --- Dashboard Stats Route ---
app.get('/api/dashboard-stats', async (req, res) => {
  try {
    const newOrders = await Order.countDocuments({ status: 'Pending' });
    const totalRevenue = await Order.aggregate([
      { $match: { status: 'Completed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalMenuItems = await Product.countDocuments();

    res.json({
      newOrders,
      totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
      totalMenuItems
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// ## ADMIN HTML ROUTES ##
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'login.html')));
app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'admin' && password === 'password123') {
    res.redirect('/admin/dashboard');
  } else {
    res.send('Invalid username or password. <a href="/admin">Try again</a>');
  }
});
app.get('/admin/dashboard', (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'index.html')));
app.get('/admin/products', (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'products.html')));
app.get('/admin/orders', (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'orders.html')));
app.get('/admin/categories', (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'categories.html')));
// New Inquiry Admin Route
app.get('/admin/inquiries', (req, res) => res.sendFile(path.join(__dirname, '..', 'admin', 'inquiries.html')));