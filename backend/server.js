
const express = require('express');
const app = express();
const connectDB = require('./config/db');

const PORT = 5000;

app.use(express.json());

connectDB();

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/entries', require('./routes/entryRoutes'));



app.listen(PORT, () => {
    console.log(`server is running on localhost ${PORT}`);
})




