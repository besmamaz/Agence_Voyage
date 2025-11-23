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

exports.adminUpdateSejour = (req, res) => {
    const { idsejour } = req.query;

    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM sejour WHERE idsejour = ?';
    db.query(sql, [idsejour], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving sejour data from database');
        }
        const sejourData = results[0];
        res.render('adminupdatesejour', { sejourData, req });
    });
};

exports.updatesejourfunction = (req, res) => {
    const { newpricesejour, newdescriptionsejour, newdeparturedate, newarrivaldate, newavailability, newhebergement, newtypesejour, newtransport, newactivities } = req.body;
    const idsejour = req.body.idsejour;
    const sql = "UPDATE sejour SET pricesejour = ?, description = ?,departuredate = ?, arrivaldate = ?,availability = ?,hebergement = ?,typesejour = ?,transport = ?,activitiessejour=?  WHERE idsejour = ?";
    const values = [newpricesejour, newdescriptionsejour, newdeparturedate, newarrivaldate, newavailability, newhebergement, newtypesejour, newtransport, newactivities, idsejour];

    db.query(sql, values, function(error, results, fields) {
        if (error) {
            console.log(error);
            return res.status(500).send(error);
        }
        console.log(results);
        const message = 'sejour updated';
        return res.redirect('/adminsejour');
    });
};