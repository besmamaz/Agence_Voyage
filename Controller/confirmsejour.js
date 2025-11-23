const nodemailer = require('nodemailer');
const mysql = require('mysql');
const dotenv = require('dotenv');

dotenv.config({ path: './.env' });

const db = mysql.createConnection({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE,
});

exports.adminConfirmationFlight = (req, res) => {
    const idreservationsejour = parseInt(req.query.idresarvationsejour);
    console.log(idreservationsejour);
    if (isNaN(idreservationsejour)) {
        res.status(400).send("Invalid idreservationsejour");
        return;
    }

    // Use the idreservation to retrieve the reservation data from your database
    const sql = `SELECT  client.*, sejour.*, resarvationsejour.*, billet.*, hotel.*
    FROM resarvationsejour
    INNER JOIN client ON resarvationsejour.idclientttt = client.idclient
    INNER JOIN sejour ON resarvationsejour.idsejour = sejour.idsejour
    INNER JOIN billet ON sejour.transport = billet.idbillet
    INNER JOIN hotel ON sejour.hebergement = hotel.idhotel
    WHERE resarvationsejour.idresarvationsejour = ?;`;
    db.query(sql, [idreservationsejour], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving reservation data from database');
        }
        const sqql = `SELECT  client.*,  resarvationsejour.*
        FROM resarvationsejour
        INNER JOIN client ON resarvationsejour.idclientttt = client.idclient
        WHERE resarvationsejour.idresarvationsejour = ? `;
        db.query(sqql, [idreservationsejour], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error retrieving reservation data from database');
            }

            const reservation = results[10];

            const email = result[0].mailclient;
            console.log(reservation);
            res.render('adminconfirmationsejour', { reservation, req, email });
        });
    });
};

exports.sendConfirmationEmail = (req, res) => {
    const { email, text } = req.body;
    const idreservationsejour = parseInt(req.body.idresarvationsejour);
    console.log(idreservationsejour);
    if (isNaN(idreservationsejour)) {
        res.status(400).send("Invalid idreservationsejou");
        return;
    }
    // Use the idresarvationvol to retrieve the reservation data from your database
    const sql = 'SELECT * FROM resarvationsejour WHERE idresarvationsejour = ?';
    db.query(sql, [idreservationsejour], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving reservation data from database');
        }

        const reservation = results[0];

        // create a transporter object with the SMTP server configuration
        const transporter = nodemailer.createTransport({
            host: 'smtp.gmail.com', // the hostname of the SMTP server
            port: 587, // the port number used for SMTP
            secure: false, // use SSL/TLS when connecting to the server (recommended)
            auth: {
                user: 'travel09agency@gmail.com', // your email address
                pass: 'cfsjajiddngkdejg', // your email password or an application-specific password
            },
        });

        // create a mailOptions object with the email details
        const mailOptions = {
            from: 'travel09agency@gmail.com', // sender's email address
            to: email, // recipient's email address
            subject: 'Reservation Confirmation', // email subject
            text: text,
        };

        // send the email using the transporter object
        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log(error);
                res.send('error');
            } else {
                console.log('email sent:' + info.response);
                const sqlSelect = 'SELECT idsejour FROM resarvationsejour WHERE idresarvationsejour = ?';
                db.query(sqlSelect, [idreservationsejour], (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).send('Error retrieving sejour id from database');
                    } else {
                        const idsejour = result[0].idsejour; // retrieve idsejour from the result
                        const sqlUpdate = 'UPDATE sejour SET disponibilité = disponibilité - 1 WHERE idsejour = ?';
                        db.query(sqlUpdate, [idsejour], (err, result) => {
                            if (err) {
                                console.error(err);
                                return res.status(500).send('Error updating sejour availability in database');
                            } else {
                                const sqlUpdateReservation = 'UPDATE resarvationsejour SET status = ? WHERE idresarvationsejour = ?';
                                db.query(sqlUpdateReservation, ['confirmed', idreservationsejour], (err, result) => {
                                    if (err) {
                                        console.error(err);
                                        return res.status(500).send('Error updating reservation status in database');
                                    } else {
                                        res.redirect('/reservationsejour');
                                    }
                                });
                            }
                        });
                    }
                });
            };
        });
    });
}