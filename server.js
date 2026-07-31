const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const categoryRouter = require('./routes/categoryRouter');
const productRouter = require('./routes/productRouter'); // 1. Add this import

dotenv.config();
const app = express();
connectDB();
app.use(express.json());

// Routes Mounting
app.use('/categories', categoryRouter);
app.use('/products', productRouter); // 2. Add this mounting link

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server operating seamlessly on port ${PORT}`);
});
