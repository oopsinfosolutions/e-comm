const express = require('express');
const mongoose = require('mongoose')
const cors = require('cors')
const app = express();
require('dotenv').config()
const cookieParser = require('cookie-parser')
const bodyParser = require('body-parser')
const port = process.env.PORT || 5000



// middlewere
app.use(express.json({ limit: "25mb" }));
app.use((express.urlencoded({ limit: "25mb" })));
app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// const allowedOrigins = [
//     'http://localhost:5173',
//     'https://your-frontend.onrender.com' // 🔁 Replace with your actual deployed frontend URL

// ];

const allowedOrigins = [
    'http://localhost:5173', // local dev
    'https://e-comm-frontend-gek9.onrender.com' // ✅ actual deployed frontend URL
];

app.use(cors({
    origin: function(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));




// all Routes
const authRoutes = require('./src/users/user.route');
const productRoutes = require('./src/products/products.route');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes)


main()
    .then(() => console.log("MongoDB is successfully connected"))
    .catch(err => console.error("MongoDB connection error:", err));

async function main() {
    await mongoose.connect(process.env.DB_URL);

    app.get('/', (req, res) => {
        res.send('Hello World');
    });
}



app.listen(port, () => {
    console.log(`Example app is listening on port ${port}`);
});