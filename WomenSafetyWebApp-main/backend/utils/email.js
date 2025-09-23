const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
require('dotenv').config();
const { gmailContent, successFullVerification, mapLocation, mapLocationNearby } = require('./emailTemplate');
const secret_key = process.env.ACCESS_TOKEN_SECRET;

// Generate email verification JWT token
const generateVerificationToken = (email) => {
    return jwt.sign({ email }, secret_key, { expiresIn: '1d' });
};

// Send verification email
const sendVerificationEmail = async (recipientEmail, verificationToken) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD, // use App Password for Gmail
            }
        });

        const emailContent = gmailContent(verificationToken);

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: recipientEmail,
            subject: 'Email Verification',
            html: emailContent
        });

        console.log(`Verification email sent to ${recipientEmail}`);
    } catch (error) {
        console.error('Error sending verification email:', error);
    }
};

// Send SOS email to user + primary contacts
const sendHelpEmail = async (recipientEmails, lat, long, username, pincode, formatted_address) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD,
            }
        });

        const emailContent = mapLocation(lat, long, username, pincode, formatted_address);

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: recipientEmails,
            subject: `${username} NEEDS HELP!!!`,
            html: emailContent
        });

        console.log(`SOS email sent to ${recipientEmails}`);
    } catch (error) {
        console.error('Error sending SOS email:', error);
    }
};

// Send SOS email to nearby contacts
const sendHelpEmailContacts = async (recipientEmails, lat, long, username, pincode, formatted_address) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL,
                pass: process.env.PASSWORD,
            }
        });

        const emailContent = mapLocationNearby(lat, long, username, pincode, formatted_address);

        await transporter.sendMail({
            from: process.env.EMAIL,
            to: recipientEmails,
            subject: `${username} NEEDS HELP!!!`,
            html: emailContent
        });

        console.log(`Nearby SOS email sent to ${recipientEmails}`);
    } catch (error) {
        console.error('Error sending nearby SOS email:', error);
    }
};

module.exports = {
    generateVerificationToken,
    sendVerificationEmail,
    sendHelpEmailContacts,
    sendHelpEmail
};
