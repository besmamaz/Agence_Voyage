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

exports.addsejourfunction = (req, res) => {
    const { pricesejour, villesejour, payssejour, descriptionsejour, activitiessejour, departuresejour, arrivalsejour, availability, hebergement, typesejour, transport } = req.body;
    const files = req.files;
    const imageNames = [];

    for (let i = 1; i <= 4; i++) {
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
    const departureDate = new Date(departuresejour).toISOString().slice(0, 10);
    const arrivalDate = new Date(arrivalsejour).toISOString().slice(0, 10);
    const query = `INSERT INTO sejour SET pricesejour = ?,villesejour = ?,payssejour = ?, description = ?, activitiessejour = ?, departuredate = ?,arrivaldate = ?,availability = ?,hebergement = ?,typesejour = ?,transport = ?,imagesejour1 = ?, imagesejour2 = ?, imagesejour3 = ?, imagesejour4 = ?`;
    db.query(query, [pricesejour, villesejour, payssejour, descriptionsejour, activitiessejour, departureDate, arrivalDate, availability, hebergement, typesejour, transport, imageNames[0], imageNames[1], imageNames[2], imageNames[3], ], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send(err);
        }
        console.log(result);
        const message = 'sejour registered';
        return res.redirect('/adminsejour');
    });
};