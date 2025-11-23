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

exports.adminUpdateRoom = (req, res) => {
    const { idhotel, idroom } = req.query;

    // Use the idroom to retrieve the room data from your database
    const sql = 'SELECT * FROM room WHERE idroom = ? AND idhotel = ?';
    db.query(sql, [idroom, idhotel], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving room data from database');
        }

        const roomData = results[0];
        res.render('adminupdateroom', { roomData, req });
    });
};


exports.updateroomfunction = (req, res) => {
    const { newdescriptionroom, pricefullboard, pricehalfboard, pricebreakfast, pricewithoutboard } = req.body;
    const idhotel = parseInt(req.body.idhotel); // Convert to integer
    const idroom = parseInt(req.body.idroom); // Convert to integer



    const sql = "UPDATE room SET   description = ? , pricefullboard = ? , pricehalfboard = ?, pricebreakfast = ?, pricewithoutboard =? WHERE idhotel = ? AND idroom = ?";
    const values = [newdescriptionroom, pricefullboard, pricehalfboard, pricebreakfast, pricewithoutboard, idhotel, idroom];
    db.query(sql, values, function(error, results, fields) {
        if (error) {
            console.log(error);
            return res.status(500).send(error);
        }
        let sqqql = "SELECT * FROM hotel WHERE idhotel=?";
        let sqql = "SELECT * FROM room WHERE idhotel=?";
        let data = {}; // create an empty object to hold both sets of data

        db.query(sqqql, [idhotel], (err, rows) => {
            if (err) throw err;
            data.hotels = rows; // add 'clients' data to the object
            db.query(sqql, [idhotel], (err, Rows) => {
                if (err) throw err;
                data.rooms = Rows; // add 'rooms' data to the object
                res.render('admindetailhotel', data); // render the object
            });
        });
    });
};