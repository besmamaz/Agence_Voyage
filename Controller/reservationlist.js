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

exports.reservationlistfunction = (req, res) => {
    let sql = `SELECT reservationroom.idreservationroom, client.*, room.*, reservationroom.*, hotel.*
    FROM reservationroom
    INNER JOIN client ON reservationroom.idclient = client.idclient
    INNER JOIN room ON reservationroom.idroom = room.idroom
    INNER JOIN hotel ON room.idhotel = hotel.idhotel
    WHERE reservationroom.status = ?;`;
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
        let sqql = `SELECT reservationroom.idreservationroom, client.*, room.*, reservationroom.*, hotel.*
        FROM reservationroom
        INNER JOIN client ON reservationroom.idclient = client.idclient
        INNER JOIN room ON reservationroom.idroom = room.idroom
        INNER JOIN hotel ON room.idhotel = hotel.idhotel
        WHERE reservationroom.status = ?;`;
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
            res.render('adminreservation', { reservations, reservationns });
        });
    });
}