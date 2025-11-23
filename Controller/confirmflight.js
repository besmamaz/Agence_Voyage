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
    const idresarvationvol = parseInt(req.query.idresarvationvol);
    console.log(idresarvationvol);
    if (isNaN(idresarvationvol)) {
        res.status(400).send("Invalid idresarvationvol");
        return;
    }

    // Use the idreservation to retrieve the reservation data from your database
    const sql = `SELECT  client.*, billetvol.*, resarvationvol.*, billet.*
    FROM resarvationvol
    INNER JOIN client ON resarvationvol.idclientt = client.idclient
    INNER JOIN billetvol ON resarvationvol.idbilletvol = billetvol.idbilletvol
    INNER JOIN billet ON billetvol.idbillet = billet.idbillet
    WHERE resarvationvol.idresarvationvol = ?;`;
    db.query(sql, [idresarvationvol], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving reservation data from database');
        }
        const sqql = `SELECT  client.*,  resarvationvol.*
        FROM resarvationvol
        INNER JOIN client ON resarvationvol.idclientt = client.idclient
        WHERE resarvationvol.idresarvationvol = ? `;
        db.query(sqql, [idresarvationvol], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error retrieving reservation data from database');
            }

            const reservation = results[10];

            const email = result[0].mailclient;
            console.log(reservation);
            res.render('adminconfirmationflight', { reservation, req, email });
        });
    });
};

exports.sendConfirmationEmail = (req, res) => {
    const { email, text } = req.body;
    const idresarvationvol = parseInt(req.body.idresarvationvol);
    console.log(idresarvationvol);
    if (isNaN(idresarvationvol)) {
        res.status(400).send("Invalid idresarvationvol");
        return;
    }
    // Use the idresarvationvol to retrieve the reservation data from your database
    const sql = 'SELECT * FROM resarvationvol WHERE idresarvationvol = ?';
    db.query(sql, [idresarvationvol], (err, results) => {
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
                const sqlUpdate = 'UPDATE resarvationvol SET status = ? WHERE idresarvationvol = ?';
                db.query(sqlUpdate, ['confirmed', idresarvationvol], (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).send('Error updating reservation status in database');
                    }







                    res.redirect('/reservationflight');
                });
            };
        });

    });
}