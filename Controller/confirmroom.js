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
    const idreservationroom = parseInt(req.query.idreservationroom);
    console.log(idreservationroom);
    if (isNaN(idreservationroom)) {
        res.status(400).send("Invalid idreservationroom");
        return;
    }

    // Use the idreservation to retrieve the reservation data from your database
    const sql = `SELECT  client.*, room.*, reservationroom.*, hotel.*
        FROM reservationroom
        INNER JOIN client ON reservationroom.idclient = client.idclient
        INNER JOIN room ON reservationroom.idroom = room.idroom
        INNER JOIN hotel ON room.idhotel = hotel.idhotel
        WHERE reservationroom.idreservationroom = ? `;
    db.query(sql, [idreservationroom], (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error retrieving reservation data from database');
        }
        const sqql = `SELECT  client.*,  reservationroom.*
        FROM reservationroom
        INNER JOIN client ON reservationroom.idclient = client.idclient
        WHERE reservationroom.idreservationroom = ? `;
        db.query(sqql, [idreservationroom], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error retrieving reservation data from database');
            }

            const reservation = results[10];

            const email = result[0].mailclient;
            console.log(reservation);
            res.render('adminconfirmation', { reservation, req, email });
        });
    });
};

exports.sendConfirmationEmail = (req, res) => {
    const { email, text } = req.body;
    const idreservationroom = parseInt(req.body.idreservationroom);
    console.log(idreservationroom);
    if (isNaN(idreservationroom)) {
        res.status(400).send("Invalid idreservationroom");
        return;
    }
    // Use the idreservationroom to retrieve the reservation data from your database
    const sql = 'SELECT * FROM reservationroom WHERE idreservationroom = ?';
    db.query(sql, [idreservationroom], (err, results) => {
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
                const sqlUpdate = 'UPDATE reservationroom SET status = ? WHERE idreservationroom = ?';
                db.query(sqlUpdate, ['confirmed', idreservationroom], (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).send('Error updating reservation status in database');
                    }
                    console.log(`
        Updated $ { result.affectedRows }
        row(s)
        `);





                    let sqqql = `
        SELECT reservationroom.idreservationroom, client.*, room.*, reservationroom.*, hotel.*
            FROM reservationroom
        INNER JOIN client ON reservationroom.idclient = client.idclient
        INNER JOIN room ON reservationroom.idroom = room.idroom
        INNER JOIN hotel ON room.idhotel = hotel.idhotel
        WHERE reservationroom.status = ? ;
        `;
                    db.query(sqqql, ['attente'], (err, rows) => {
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
                        let sqql = `
        SELECT reservationroom.idreservationroom, client.*, room.*, reservationroom.*, hotel.*
            FROM reservationroom
        INNER JOIN client ON reservationroom.idclient = client.idclient
        INNER JOIN room ON reservationroom.idroom = room.idroom
        INNER JOIN hotel ON room.idhotel = hotel.idhotel
        WHERE reservationroom.status = ? ;
        `;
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

                });
            }
        });
    });

};