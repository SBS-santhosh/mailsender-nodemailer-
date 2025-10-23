// server.js
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static('public'));

// Serve the contact form at the root
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Create transporter (no personal info, use env variables)
const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Verify transporter configuration
transporter.verify((error, success) => {
    if (error) {
        console.log('Transporter error:', error);
    } else {
        console.log('Server is ready to send emails');
    }
});

// Route to handle contact form submission
app.post('/send-email', async (req, res) => {
    const { name, email, subject, message } = req.body;
    
    // Validate input
    if (!name || !email || !subject || !message) {
        return res.status(400).json({
            success: false,
            message: 'All fields are required'
        });
    }
    
    // Email options (generic, no personal info)
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `Contact Form: ${subject}`,
        html: `
            <h3>Same try to Contact</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Message:</strong></p>
            <p>${message}</p>
        `,
        replyTo: email
    };
    
    // Auto-reply email options (sent to the person who filled the form)
    const autoReplyOptions = {
        from: process.env.EMAIL_USER,
        to: email, // Send to the person who submitted the form
        subject: 'Merci de nous avoir contactés !',
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
                    <h1 style="color: white; margin: 0;">Merci pour votre message !</h1>
                </div>
                
                <div style="padding: 30px; background: #f9f9f9;">
                    <p style="font-size: 16px; color: #333;">Bonjour <strong>${name}</strong>,</p>
                    
                    <p style="font-size: 16px; color: #333; line-height: 1.6;">
                      Merci de nous avoir contactés ! Votre message a bien été reçu et je vous répondrai dans les plus brefs délais.
                    </p>
                    
                    <p style="font-size: 16px; color: #333; line-height: 1.6;">
                        <strong>Your name  vous répondra dès que possible !</strong>
                    </p>
                    
                    <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea;">
                        <h3 style="color: #667eea; margin-top: 0;">Votre message :</h3>
                        <p style="color: #666;"><strong>Subject:</strong> ${subject}</p>
                        <p style="color: #666; line-height: 1.6;">${message}</p>
                    </div>
                    
                    <p style="font-size: 14px; color: #666;">
                      Si votre demande est urgente, vous pouvez répondre directement à cet e-mail.
                    </p>
                    
                    <p style="font-size: 16px; color: #333; margin-top: 30px;">
                       Bien cordialement,<br>
                        <strong>Your Name </strong>
                    </p>
                </div>
                
                <div style="background: #333; padding: 20px; text-align: center;">
                    <p style="color: #999; font-size: 12px; margin: 0;">
                       Ceci est une réponse automatique. Merci de ne pas répondre directement à cet e-mail.
                    </p>
                </div>
            </div>
        `
    };
    
    try {
        // Send email to yourself (notification)
        await transporter.sendMail(mailOptions);
        
        // Send auto-reply to the person who submitted the form
        await transporter.sendMail(autoReplyOptions);
        
        res.status(200).json({
            success: true,
            message: 'Email sent successfully'
        });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send email'
        });
    }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Open your browser and visit: http://localhost:${PORT}`);
});