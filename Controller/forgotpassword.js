const express = require("express");
const mysql = require("mysql");
const jwt = require("jsonwebtoken");
const path = require("path");
const bcrypt = require("bcryptjs");
const { promisify } = require("util");
const fileUpload = require('express-fileupload');
const nodemailer = require('nodemailer');
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
})

// Function to generate a random validation code
function generateValidationCode() {
    const characters = '0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return code;
}

exports.sendValidationCode = (req, res) => {
    const { email } = req.body;

    if (email) {
        const validationCode = generateValidationCode(); // Generate a new validation code

        // Update the validation code for the user in your database using the email
        db.query(
            'UPDATE admin SET validationcode = ? WHERE emailadmin = ?', [validationCode, email],
            (err, results) => {
                if (err) {
                    console.log(err);
                    res.send('Failed to generate validation code');
                } else {
                    // create a transporter object with the SMTP server configuration
                    const transporter = nodemailer.createTransport({
                        host: 'smtp.gmail.com', // the hostname of the SMTP server
                        port: 587, // the port number used for SMTP
                        secure: false, // use SSL/TLS when connecting to the server (recommended)
                        auth: {
                            user: 'travel09agency@gmail.com', // your email address
                            pass: 'cfsjajiddngkdejg', // your email password or an application-specific password
                        },
                    });

                    // create a mailOptions object with the email details
                    const mailOptions = {
                        from: 'travel09agency@gmail.com', // sender's email address
                        to: email, // recipient's email address
                        subject: 'Password reset', // email subject
                        text: `Your validation code is: ${validationCode}`,
                    };

                    // send the email using the transporter object
                    transporter.sendMail(mailOptions, (error, info) => {
                        if (error) {
                            console.log(error);
                            res.send('Failed to send the confirmation email');
                        } else {
                            console.log('Email sent:', info.response);
                            res.render('adminsendcode');
                        }
                    });
                }
            }
        );
    } else {
        res.send('Invalid email');
    }
};


exports.ValidationCode = async(req, res) => {
    try {
        const { code } = req.body;

        db.query('SELECT * FROM admin WHERE validationcode = ?', [code], async(err, results) => {
            if (err) {
                throw err; // handle the error here
            }
            if (!results || results.length === 0) {
                return res.send('Validation code is incorrect'); // handle the case where no results are found
            }

            // Validation code matches, render the setNewPassword template with the code
            res.render('adminchangepassword', { code });
        });
    } catch (err) {
        console.log(err);
        res.status(500).send('Internal Server Error');
    }
};


exports.setNewPassword = async(req, res) => {
    console.log(req.body);
    const { code, password } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        db.query('UPDATE admin SET passwordadmin = ? WHERE validationcode = ?', [hashedPassword, code], (err, results) => {
            if (err) {
                console.log(err);
                res.status(500).send('Internal Server Error');
            } else {
                res.redirect('/login');
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).send('Internal Server Error');
    }
};