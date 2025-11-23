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

exports.reservationsejourfunction = (req, res) => {
    let sql = `SELECT resarvationsejour.idresarvationsejour, client.*, sejour.*, resarvationsejour.*, billet.*, hotel.*
    FROM resarvationsejour
    INNER JOIN client ON resarvationsejour.idclientttt = client.idclient
    INNER JOIN sejour ON resarvationsejour.idsejour = sejour.idsejour
    INNER JOIN billet ON sejour.transport = billet.idbillet
    INNER JOIN hotel ON sejour.hebergement = hotel.idhotel
    WHERE resarvationsejour.status = ?;`;
    db.query(sql, ['attente'], (err, rows) => {
        if (err) throw err;
        reservations = rows.map(row => {
            // Check if date values are not undefined before formatting
            if (row.dateresarvation) {
                row.dateresarvation = row.dateresarvation.toLocaleDateString();
            }
            if (row.departuredate) {
                row.departuredate = row.departuredate.toLocaleDateString();
            }
            if (row.arrivaldate) {
                row.arrivaldate = row.arrivaldate.toLocaleDateString();
            }
            if (row.datenaissancepassager) {
                row.datenaissancepassager = row.datenaissancepassager.toLocaleDateString();
            }

            return row;
        });
        let sqql = `SELECT resarvationsejour.idresarvationsejour, client.*, sejour.*, resarvationsejour.*, billet.*, hotel.*
        FROM resarvationsejour
        INNER JOIN client ON resarvationsejour.idclientttt = client.idclient
        INNER JOIN sejour ON resarvationsejour.idsejour = sejour.idsejour
        INNER JOIN billet ON sejour.transport = billet.idbillet
        INNER JOIN hotel ON sejour.hebergement = hotel.idhotel
        WHERE resarvationsejour.status = ?;`;
        db.query(sqql, ['confirmed'], (err, rows) => {
            if (err) throw err;
            reservationns = rows.map(row => {
                // Check if date values are not undefined before formatting
                if (row.dateresarvation) {
                    row.dateresarvation = row.dateresarvation.toLocaleDateString();
                }
                if (row.departuredate) {
                    row.departuredate = row.departuredate.toLocaleDateString();
                }
                if (row.arrivaldate) {
                    row.arrivaldate = row.arrivaldate.toLocaleDateString();
                }
                if (row.datenaissancepassager) {
                    row.datenaissancepassager = row.datenaissancepassager.toLocaleDateString();
                }
                return row;
            });
            console.log(rows);
            res.render('adminreservationsejour', { reservations, reservationns });
        });
    });
}