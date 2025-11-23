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
    const idreservationhouse = parseInt(req.query.idreservationhouse);
    console.log(idreservationhouse);
    if (isNaN(idreservationhouse)) {
        res.status(400).send("Invalid idresarvationhouse");
        return;
    }

    // Use the idreservation to retrieve the reservation data from your database
    const sql = `SELECT  client.*, house.*, reservationhouse.*
    FROM reservationhouse
    INNER JOIN client ON reservationhouse.iddclient = client.idclient
    INNER JOIN house ON reservationhouse.idhousee = house.idhouse
    
    WHERE reservationhouse.idreservationhouse = ?;`;
    db.query(sql, [idreservationhouse], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrievingg reservation data from database');
        }
        const sqql = `SELECT  client.*,  reservationhouse.*
        FROM reservationhouse
        INNER JOIN client ON reservationhouse.iddclient = client.idclient
        WHERE reservationhouse.idreservationhouse = ? `;
        db.query(sqql, [idreservationhouse], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error retrieving reservation data from database');
            }

            const reservation = results[10];

            const email = result[0].mailclient;
            console.log(reservation);
            res.render('adminconfirmationhouse', { reservation, req, email });
        });
    });
};

exports.sendConfirmationEmail = (req, res) => {
    const { email, text } = req.body;
    const idreservationhouse = parseInt(req.body.idreservationhouse);
    console.log(idreservationhouse);
    if (isNaN(idreservationhouse)) {
        res.status(400).send("Invalid idresarvationvol");
        return;
    }
    // Use the idresarvationvol to retrieve the reservation data from your database
    const sql = 'SELECT * FROM reservationhouse WHERE idreservationhouse = ?';
    db.query(sql, [idreservationhouse], (err, results) => {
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
                const sqlUpdate = 'UPDATE reservationhouse SET status = ? WHERE idreservationhouse = ?';
                db.query(sqlUpdate, ['confirmed', idreservationhouse], (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).send('Error updating reservation status in database');
                    }







                    res.redirect('/reservationhouse');
                });
            };
        });

    });
}