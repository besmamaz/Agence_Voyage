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

exports.adminAddCruise = (req, res) => {


    // Use the idhotel to retrieve the hotel data from your database
    const sql = 'SELECT * FROM billet WHERE type= ?';
    db.query(sql, ['cruise'], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving hotel data from database');
        }

        const flightData = results[0];
        res.render('adminaddcruise', { flightData, req });
    });
};

exports.addcruisefunction = (req, res) => {
    // Extract the form data from the request body
    const { origin, destination, itinerary, numerobillet, lieuorigin, lieuarrive, datedepart, heurdepart, heurarrive, datearrive, dureealler, dureeretour, nomcompanie, economiqueclassprice, firstclassprice, businessclassprice, description } = req.body;
    const matricule = req.body.matricule;
    /*if (!matricule || !origin || !destination || !numerobillet || !lieuorigin || !lieuarrive || !heurdepart || !heurarrive || !dureealler || !dureeretour || !nomcompanie || !economiqueclassprice || !firstclassprice || !businessclassprice) {
        // Redirect to the form page with an error message
        return res.redirect('/adminaddflight?error=true');
    }*/

    // Construct the SQL query to insert the flight ticket data
    const sql = "INSERT INTO billet (type, origine, destination, Numerobillet, lieuorigine, lieudistination, datedepart, heurdepart, heurarrive, datearrive, dureealler, dureeretour, nomcompanie) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    // Execute the query with the form data
    db.query(sql, ['cruise', origin, destination, numerobillet, lieuorigin, lieuarrive, datedepart, heurdepart, heurarrive, datearrive, dureealler, dureeretour, nomcompanie], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error adding flight ticket to database');
        }

        const billetId = result.insertId; // Move this line after the result is defined

        // Construct the SQL query to insert data into the billetvol table
        const sqlBilletVol = "INSERT INTO billetcruise (idbillett, itineraire ,numerocruise,exterieure, interieure, suite,  description) VALUES (?,?,?, ?,?,?,?)";

        // Execute the query with the billetId and matricule data
        db.query(sqlBilletVol, [billetId, itinerary, matricule, economiqueclassprice, firstclassprice, businessclassprice, description], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error adding flight ticket to databasenn');
            }

            let sqqql = `SELECT b.*, bc.idbilletcruise, bc.numerocruise , bc.exterieure , bc.interieure , bc.suite ,bc.itineraire ,bc.description FROM billet b
            JOIN billetcruise bc ON b.idbillet = bc.idbillett
            WHERE b.type = ?`;
            db.query(sqqql, ['cruise'], (err, rows) => {
                if (err) throw err;
                flights = rows.map(row => {
                    // Check if date values are not undefined before formatting
                    if (row.datedepart) {
                        row.datedepart = row.datedepart.toLocaleDateString();
                    }
                    if (row.datearrive) {
                        row.datearrive = row.datearrive.toLocaleDateString();
                    }
                    const itinerary = row.itineraire ? row.itineraire.split(',').map(country => country.trim()) : [];
                    return {...row, itinerary };
                });
                res.render('admincruise', { flights });
            });
        });
    });
};