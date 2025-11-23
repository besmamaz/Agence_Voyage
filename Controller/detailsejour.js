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

exports.detailsejourfunction = (req, res) => {
    const id = req.params.idsejour;
    let sql = "SELECT * FROM sejour WHERE idsejour=?";
    let data = {}; // create an empty object to hold both sets of data

    db.query(sql, [id], (err, rows) => {
        if (err) throw err;
        data.sejours = rows; // add 'houses' data to the object
        res.render("admindetailsejour", data); // render the view and pass data to it
    });
};