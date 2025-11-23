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


exports.addhotelfunction = (req, res) => {
    const { namehotel, villehotel, payshotel, numberstars, latitude, longitude, price, descriptionhotel, emailhotel } = req.body;
    const files = req.files;
    const imageNames = [];

    for (let i = 1; i <= 4; i++) {
        const file = files[`image${i}`];
        if (file) {
            const imageName = file.name;
            imageNames.push(imageName);

            if (file.mimetype == "image/jpeg" || file.mimetype == "image/png" || file.mimetype == "image/gif" || file.mimetype == "image/jpg" || file.mimetype == "image/webp") {
                file.mv(`public/images/uploaded_images/${imageName}`, function(err) {
                    if (err)
                        return res.status(500).send(err);
                });
            }
        }
    }

    const query = `INSERT INTO hotel SET nomhotel = ?, villehotel = ?,payshotel=?,nombretoile=?,prixtotal=? ,location = POINT(?,?), imagehotel1 = ?, imagehotel2 = ?, imagehotel3 = ?, imagehotel4 = ?, description = ?,emailhotel=?`;

    db.query(query, [namehotel, villehotel, payshotel, numberstars, price, latitude, longitude, imageNames[0], imageNames[1], imageNames[2], imageNames[3], descriptionhotel, emailhotel], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }

        console.log(result);
        const message = 'hotel registered';
        return res.redirect('/adminhotel');
    });
};