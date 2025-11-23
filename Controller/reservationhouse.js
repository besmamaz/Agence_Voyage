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

exports.reservationhousefunction = (req, res) => {
    let sql = `SELECT reservationhouse.idreservationhouse, client.*, house.*, reservationhouse.*
    FROM reservationhouse
    INNER JOIN client ON reservationhouse.iddclient = client.idclient
    INNER JOIN house ON reservationhouse.idhousee = house.idhouse
    
    WHERE reservationhouse.status = ?;`;
    db.query(sql, ['attente'], (err, rows) => {
        if (err) throw err;
        reservations = rows.map(row => {
            // Check if date values are not undefined before formatting
            if (row.dateresarvation) {
                row.dateresarvation = row.dateresarvation.toLocaleDateString();
            }
            if (row.datedebut) {
                row.datedebut = row.datedebut.toLocaleDateString();
            }
            if (row.datefin) {
                row.datefin = row.datefin.toLocaleDateString();
            }
            if (row.datenaissancepassager) {
                row.datenaissancepassager = row.datenaissancepassager.toLocaleDateString();
            }

            return row;
        });
        let sqql = `SELECT reservationhouse.idreservationhouse, client.*, house.*, reservationhouse.*
        FROM reservationhouse
        INNER JOIN client ON reservationhouse.iddclient = client.idclient
        INNER JOIN house ON reservationhouse.idhousee = house.idhouse
        
        WHERE reservationhouse.status = ?;`;
        db.query(sqql, ['confirmed'], (err, rows) => {
            if (err) throw err;
            reservationns = rows.map(row => {
                // Check if date values are not undefined before formatting
                if (row.dateresarvation) {
                    row.dateresarvation = row.dateresarvation.toLocaleDateString();
                }
                if (row.datedebut) {
                    row.datedebut = row.datedebut.toLocaleDateString();
                }
                if (row.datefin) {
                    row.datefin = row.datefin.toLocaleDateString();
                }
                if (row.datenaissancepassager) {
                    row.datenaissancepassager = row.datenaissancepassager.toLocaleDateString();
                }
                return row;
            });
            res.render('adminreservationhouse', { reservations, reservationns });
        });
    });
}