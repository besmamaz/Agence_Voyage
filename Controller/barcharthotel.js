const express = require("express");
const mysql = require("mysql");
const dotenv = require("dotenv");
const { Chart } = require("chart.js");

dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
})

exports.dashboardhotel = async(req, res) => {
    const query = `SELECT YEAR(rr.dateresarvation) AS year, COUNT(*) AS count
                   FROM reservationroom AS rr
                   JOIN room AS r ON rr.idroom = r.idroom
                   JOIN hotel AS h ON r.idhotel = h.idhotel
                   GROUP BY year
                   ORDER BY year`;

    const queryCount = `SELECT COUNT(*) AS reservationCount FROM reservationroom`;

    db.query(query, (error, results) => {
        if (error) {
            console.error('Error executing the query: ' + error.stack);
            res.status(500).json({ error: 'Error retrieving data from the database.' });
            return;
        }

        const years = results.map(row => row.year);
        const counts = results.map(row => row.count);

        const queryCount = 'SELECT COUNT(*) AS reservationCount FROM reservationhouse';
        db.query(queryCount, (errorCount, resultsCount) => {
            if (errorCount) {
                console.error('Error executing the count query: ' + errorCount.stack);
                res.status(500).json({ error: 'Error retrieving data from the database.' });
                return;
            }
            const reservationCount = resultsCount[0].reservationCount;

            const queryCountt = 'SELECT COUNT(*) AS reservationCountt FROM resarvationsejour';
            db.query(queryCountt, (errorCountt, resultsCountt) => {
                if (errorCountt) {
                    console.error('Error executing the count query: ' + errorCountt.stack);
                    res.status(500).json({ error: 'Error retrieving data from the database.' });
                    return;
                }
                const reservationCountt = resultsCountt[0].reservationCountt;

                const queryCounttt = 'SELECT COUNT(*) AS reservationCounttt FROM resarvationvol';
                db.query(queryCounttt, (errorCounttt, resultsCounttt) => {
                    if (errorCounttt) {
                        console.error('Error executing the count query: ' + errorCounttt.stack);
                        res.status(500).json({ error: 'Error retrieving data from the database.' });
                        return;
                    }
                    const reservationCounttt = resultsCounttt[0].reservationCounttt;

                    const queryCountttt = 'SELECT COUNT(*) AS reservationCountttt FROM resarvationcruise';
                    db.query(queryCountttt, (errorCountttt, resultsCountttt) => {
                        if (errorCountttt) {
                            console.error('Error executing the count query: ' + errorCountttt.stack);
                            res.status(500).json({ error: 'Error retrieving data from the database.' });
                            return;
                        }
                        const reservationCountttt = resultsCountttt[0].reservationCountttt;

                        const queryCountttttt = 'SELECT COUNT(*) AS registrationCount FROM client';
                        db.query(queryCountttttt, (errorCountttttt, resultsCountttttt) => {
                            if (errorCountttttt) {
                                console.error('Error executing the count query: ' + errorCountttttt.stack);
                                res.status(500).json({ error: 'Error retrieving data from the database.' });
                                return;
                            }
                            const registrationCount = resultsCountttttt[0].registrationCount;

                            const queryCountttttt = 'SELECT COUNT(*) AS reservationCountttttt FROM reservationroom';
                            db.query(queryCountttttt, (errorCountttttt, resultsCountttttt) => {
                                if (errorCountttttt) {
                                    console.error('Error executing the count query: ' + errorCountttttt.stack);
                                    res.status(500).json({ error: 'Error retrieving data from the database.' });
                                    return;
                                }
                                const reservationCountttttt = resultsCountttttt[0].reservationCountttttt;

                                // Render the chart and pass the reservation count to the view template
                                res.render("admindashboardhotel", { years, counts, reservationCount, reservationCountt, reservationCounttt, reservationCountttt, registrationCount, reservationCountttttt });
                            });
                        });
                    });
                });
            });
        });
    });
}