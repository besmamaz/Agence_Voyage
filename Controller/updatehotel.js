const express = require("express");
const fileUpload = require('express-fileupload');
const bodyParser = require("body-parser");
const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
});

exports.adminUpdateHotel = (req, res) => {
    const { idhotel } = req.query;

    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM hotel WHERE idhotel = ?';
    db.query(sql, [idhotel], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving hotel data from database');
        }

        const hotelData = results[0];
        res.render('adminupdatehotel', { hotelData, req });
    });
};


exports.updatehotelfunction = (req, res) => {
    const { newnamehotel, newpricehotel, newdescriptionhotel, newemail } = req.body;
    const idhotel = req.body.idhotel;

    const sql = "UPDATE hotel SET nomhotel = ?, prixtotal = ?, description = ? ,emailhotel = ? WHERE idhotel = ?";
    const values = [newnamehotel, newpricehotel, newdescriptionhotel, newemail, idhotel];

    db.query(sql, values, function(error, results, fields) {
        if (error) {
            console.log(error);
            return res.status(500).send(error);
        }

        console.log(results);
        const message = 'hotel updated';
        return res.redirect('/adminhotel');
    });
};