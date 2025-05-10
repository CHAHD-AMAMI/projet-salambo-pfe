// routes/contact.js (with ES Modules enabled)

import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: "rouakhmila@gmail.com",  // stored in .env
        pass: "cyhr hmtg jczc aiza",  // stored in .env
    },
});

router.post('/contact', async (req, res) => {
    const { name, email, phone, message } = req.body;

    const mailOptions = {
        from: email,
        to: "rouakhmila@gmail.com", // send to your own inbox
        subject: `Nouveau message de ${name}`,
        text: `Nom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nMessage:\n${message}`,
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).send('Message envoyé avec succès.');
    } catch (error) {
        console.error(error);
        res.status(500).send("Erreur lors de l'envoi.");
    }
});

export default router;
