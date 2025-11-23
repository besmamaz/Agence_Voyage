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

exports.adminUpdateclient = (req, res) => {
    const { idclient } = req.query;
    // Use the idhotel to retrieve the hotel data from
    const sql = 'SELECT * FROM client WHERE idclient = ?';
    db.query(sql, [idclient], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving data from database');
        }

        const clientData = results[0];
        res.render('adminupdateclient', { clientData, req });
    });
};

exports.updateprofileclientfunction = async(req, res) => {
    try {
        const idclient = req.body.clientId;
        console.log(req.body);
        const { password, newfirstname, newlastname, newemail, newphone, newbirthday, newpassword, newpasswordconfirm } = req.body;

        // Get the current client's hashed password from the database
        const [client] = await db.promise().query('SELECT passwordclient FROM client WHERE idclient = ?', [idclient]);
        const isMatch = await bcrypt.compare(password, client[0].passwordclient);

        if (!isMatch) {
            res.send('The old password is incorrect');
        } else if (newpassword !== newpasswordconfirm) {
            res.send('Passwords do not match');
        } else {
            // Get all emails of the clients except the one being updated
            const [results] = await db.promise().query('SELECT emailclient FROM client WHERE idclient != ?', [idclient]);

            // Check if the new email is already in use by any other client
            const clientEmails = results.map(client => client.emailclient);
            if (clientEmails.includes(newemail)) {
                res.send('The email is already in use');
            } else {
                const newhashedPassword = await bcrypt.hash(newpassword, 10);
                await db.promise().execute('UPDATE client SET firstnameclient = ?, lastnameclient = ?, emailclient = ?, phoneclient = ?, datebirth = ?, passwordclient = ? WHERE idclient = ?', [newfirstname, newlastname, newemail, newphone, newbirthday, newhashedPassword, idclient]);
                res.redirect('/adminhome');
            }
        }
    } catch (error) {
        console.log(error);
        res.status(500).send('Error updating data in the database');
    }
};