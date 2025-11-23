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

exports.adminAddRoom = (req, res) => {
    const { idhotel } = req.query;

    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM hotel WHERE idhotel = ?';
    db.query(sql, [idhotel], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving hotel data from database');
        }

        const hotelData = results[0];
        res.render('adminaddroom', { hotelData, req });
    });
};

exports.addroomfunction = (req, res) => {
    console.log('addroomfunction called');
    // check the parameters being passed
    const idhotel = parseInt(req.body.idhotel);
    if (isNaN(idhotel)) {
        // handle the case where idhotel is not a valid number
        return res.status(400).send('Invalid idhotel parameter');
    }

    const { typeroom, descriptionroom, roomnumber, pricefullboard, pricehalfboard, pricebreakfast, pricewithoutboard } = req.body;
    const files = req.files;
    const file = files[`imageroom`];
    const imageroom = file.name;

    if (file.mimetype == "image/jpeg" || file.mimetype == "image/png" || file.mimetype == "image/gif" || file.mimetype == "image/jpg" || file.mimetype == "image/webp") {
        file.mv(`public/images/uploaded_images/${imageroom}`, function(err) {
            if (err)
                return res.status(500).send(err);
        });
    }
    const query = `INSERT INTO room SET typeroom = ?,  description = ?, image = ?,numberroom = ?, idhotel = ?, pricefullboard = ?, pricehalfboard = ?, pricebreakfast = ?, pricewithoutboard = ?`;
    db.query(query, [typeroom, descriptionroom, imageroom, roomnumber, idhotel, pricefullboard, pricehalfboard, pricebreakfast, pricewithoutboard], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }
        let sql = "SELECT * FROM hotel WHERE idhotel=?";
        let sqql = "SELECT * FROM room WHERE idhotel=?";
        let data = {}; // create an empty object to hold both sets of data

        db.query(sql, [idhotel], (err, rows) => {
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