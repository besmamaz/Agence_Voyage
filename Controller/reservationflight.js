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

exports.reservationflightfunction = (req, res) => {
    let sql = `SELECT resarvationvol.idresarvationvol, client.*, billetvol.*, resarvationvol.*, billet.*
    FROM resarvationvol
    INNER JOIN client ON resarvationvol.idclientt = client.idclient
    INNER JOIN billetvol ON resarvationvol.idbilletvol = billetvol.idbilletvol
    INNER JOIN billet ON billetvol.idbillet = billet.idbillet
    WHERE resarvationvol.status = ?;`;
    db.query(sql, ['attente'], (err, rows) => {
        if (err) throw err;
        reservations = rows.map(row => {
            // Check if date values are not undefined before formatting
            if (row.dateresarvation) {
                row.dateresarvation = row.dateresarvation.toLocaleDateString();
            }
            if (row.datedepart) {
                row.datedepart = row.datedepart.toLocaleDateString();
            }
            if (row.datearrive) {
                row.datearrive = row.datearrive.toLocaleDateString();
            }
            if (row.datenaissancepassager) {
                row.datenaissancepassager = row.datenaissancepassager.toLocaleDateString();
            }

            return row;
        });
        let sqql = `SELECT resarvationvol.idresarvationvol, client.*, billetvol.*, resarvationvol.*, billet.*
        FROM resarvationvol
        INNER JOIN client ON resarvationvol.idclientt = client.idclient
        INNER JOIN billetvol ON resarvationvol.idbilletvol = billetvol.idbilletvol
        INNER JOIN billet ON billetvol.idbillet = billet.idbillet
        WHERE resarvationvol.status = ?;`;
        db.query(sqql, ['confirmed'], (err, rows) => {
            if (err) throw err;
            reservationns = rows.map(row => {
                // Check if date values are not undefined before formatting
                if (row.datereservation) {
                    row.datereservation = row.datereservation.toLocaleDateString();
                }
                if (row.datedepart) {
                    row.datedepart = row.datedepart.toLocaleDateString();
                }
                if (row.datearrive) {
                    row.datearrive = row.datearrive.toLocaleDateString();
                }
                if (row.datenaissancepassager) {
                    row.datenaissancepassager = row.datenaissancepassager.toLocaleDateString();
                }
                return row;
            });
            res.render('adminreservationflight', { reservations, reservationns });
        });
    });
}