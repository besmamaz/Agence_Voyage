const express = require("express");
const fileUpload = require('express-fileupload');
const bodyParser = require("body-parser");
const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });
const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
})

exports.adminUpdateHouse = (req, res) => {
    const { idhouse } = req.query;

    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM house WHERE idhouse = ?';
    db.query(sql, [idhouse], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving house data from database');
        }
        const houseData = results[0];
        res.render('adminupdatehouse', { houseData, req });
    });
};

exports.updatehousefunction = (req, res) => {
    const { newpricehouse, newdescriptionhouse, newnumfloor } = req.body;
    const idhouse = req.body.idhouse;

    const sql = "UPDATE house SET pricehouse = ?, description = ?,numfloor = ?  WHERE idhouse = ?";
    const values = [newpricehouse, newdescriptionhouse, newnumfloor, idhouse];

    db.query(sql, values, function(error, results, fields) {
        if (error) {
            console.log(error);
            return res.status(500).send(error);
        }
        console.log(results);
        const message = 'house updated';
        return res.redirect('/adminhouse');
    });
};