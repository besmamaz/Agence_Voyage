const express = require("express");
const fileUpload = require('express-fileupload');
const bodyParser = require("body-parser");
const mysql = require("mysql");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const path = require("path");
const bcrypt = require("bcryptjs");
const { promisify } = require("util");
dotenv.config({ path: "./.env" });
const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
})

exports.adminUpdateprofile = (req, res) => {
    const { idadmin } = req.query;
    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM admin WHERE idadmin = ?';
    db.query(sql, [idadmin], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving data from database');
        }

        const adminData = results[0];
        res.render('adminupdateprofile', { adminData, req });
    });
};

exports.updateprofileadminfunction = async(req, res) => {
    try {
        const idadmin = req.body.idadmin;
        console.log(req.body);
        const { password, newfirstname, newlastname, newemail, newphone, newbirthday, newpassword, newpasswordconfirm } = req.body;

        // Get the current admin's hashed password from the database
        const [admin] = await db.promise().query('SELECT passwordadmin FROM admin WHERE idadmin = ?', [idadmin]);
        const isMatch = await bcrypt.compare(password, admin[0].passwordadmin);

        if (!isMatch) {
            res.send('The old password is incorrect');
        } else if (newpassword !== newpasswordconfirm) {
            res.send('Passwords do not match');
        } else {
            // Get all emails of the admins except the one being updated
            const results = await db.promise().query('SELECT emailadmin FROM admin WHERE idadmin != ?', [idadmin]);

            // Check if the new email is already in use by any other admin
            const adminEmails = results[0].map(admin => admin.emailadmin);
            if (adminEmails.includes(newemail)) {
                res.send('The email is already in use');
            } else {
                const newhashedPassword = await bcrypt.hash(newpassword, 10);
                db.promise().execute(
                    'UPDATE admin SET firstnameadmin = ?, lastnameadmin = ?, emailadmin = ?, phoneadmin = ?, datebirth = ?, passwordadmin = ? WHERE idadmin = ?', [newfirstname, newlastname, newemail, newphone, newbirthday, newhashedPassword, idadmin]
                );
                res.redirect('/adminprofile');
            }
        }
    } catch (error) {
        console.log(error);
        res.status(500).send('Error updating data in database');
    }
};