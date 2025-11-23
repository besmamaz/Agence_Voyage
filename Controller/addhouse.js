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
})

exports.addhousefunction = (req, res) => {
    const { pricehouse, villehouse, payshouse, descriptionhouse, numbedroom, numbathroom, numfloor, surface } = req.body;
    const files = req.files;
    const imageNames = [];

    for (let i = 1; i <= 6; i++) {
        const file = files[`image${i}`];
        if (file) {
            const imageName = file.name;
            imageNames.push(imageName);
            if (file.mimetype == "image/jpeg" || file.mimetype == "image/png" || file.mimetype == "image/gif" || file.mimetype == "image/jpg") {
                file.mv(`public/images/uploaded_images/${imageName}`, function(err) {
                    if (err) {
                        console.log(err);
                        return res.status(500).send(err);
                    }
                });
            }
        }
    }

    const query = `INSERT INTO house SET pricehouse = ?,villehouse = ?,payshouse=?,imagehouse1 = ?, imagehouse2 = ?, imagehouse3 = ?, imagehouse4 = ?,imagehouse5 = ?,imagehouse6 = ?, description = ?,numbedroom = ?,numbathroom = ?,numfloor = ?,surface = ?`;
    db.query(query, [pricehouse, villehouse, payshouse, imageNames[0], imageNames[1], imageNames[2], imageNames[3], imageNames[4], imageNames[5], descriptionhouse, numbedroom, numbathroom, numfloor, surface], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }
        console.log(result);
        const message = 'house registered';
        return res.redirect('/adminhouse');
    });
};