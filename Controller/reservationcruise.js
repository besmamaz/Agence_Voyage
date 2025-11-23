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

exports.reservationcruisefunction = (req, res) => {
    let sql = `SELECT resarvationcruise.idresarvationcruise, client.*, billetcruise.*, resarvationcruise.*, billet.*
    FROM resarvationcruise
    INNER JOIN client ON resarvationcruise.idclienttt = client.idclient
    INNER JOIN billetcruise ON resarvationcruise.idbilletcruise = billetcruise.idbilletcruise
    INNER JOIN billet ON billetcruise.idbillett = billet.idbillet
    WHERE resarvationcruise.status = ?;`;
    db.query(sql, ['attente'], (err, rows) => {
        if (err) throw err;
        reservations = rows.map(row => {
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
        let sqql = `SELECT resarvationcruise.idresarvationcruise, client.*, billetcruise.*, resarvationcruise.*, billet.*
        FROM resarvationcruise
        INNER JOIN client ON resarvationcruise.idclienttt = client.idclient
        INNER JOIN billetcruise ON resarvationcruise.idbilletcruise = billetcruise.idbilletcruise
        INNER JOIN billet ON billetcruise.idbillett = billet.idbillet
        WHERE resarvationcruise.status = ?;`;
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
            res.render('adminreservationcruise', { reservations, reservationns });
        });
    });
}