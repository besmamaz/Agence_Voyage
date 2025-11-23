const express = require("express");
const fileUpload = require('express-fileupload');
const mysql = require("mysql");
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
});
exports.detailhotelfunction = (req, res) => {
    const id = req.params.idhotel;
    let sql = "SELECT * FROM hotel WHERE idhotel=?";
    let sqql = "SELECT * FROM room WHERE idhotel=?";
    let data = {}; // create an empty object to hold both sets of data

    db.query(sql, [id], (err, rows) => {
        if (err) throw err;
        data.hotels = rows; // add 'clients' data to the object
        db.query(sqql, [id], (err, Rows) => {
            if (err) throw err;
            data.rooms = Rows; // add 'rooms' data to the object
            res.render('admindetailhotel', data); // render the object
        });
    });
}