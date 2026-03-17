require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { PrivateEnclave } = require('./processor');

const app = express();
app.use(cors());
app.use(express.json());

const enclave = new PrivateEnclave();

app.post('/verify', async (req, res) => {
    try {
        const { txnHash, contentId } = req.body;
        const result = await enclave.processPayment(txnHash, contentId);
        res.json(result);
    } catch (error) {
        res.status(500).json({ status: "Error", message: error.message });
    }
});

app.listen(8080, () => {
    console.log('--- Private Enclave Backend Running on Port 8080 ---');
});