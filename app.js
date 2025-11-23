const express = require("express");
const bodyParser = require("body-parser");
const ejs = require("ejs");
const path = require("path");
const fileUpload = require('express-fileupload');
const mysql = require("mysql");
const methodOverride = require("method-override");
const dotenv = require("dotenv");
const nodemailer = require('nodemailer');
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


dotenv.config({ path: "./.env" });
const app = express();
const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
})
const publicDirectery = path.join(__dirname, './public');
app.use(express.static(publicDirectery));
app.use(express.static('public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.urlencoded({ extended: false, limit: '50mb' }));
app.use(bodyParser.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());
app.use(bodyParser.json());
app.use(methodOverride('_method'));
app.set('view engine', 'html');
app.set('view engine', 'ejs');

app.set('views', './views');
app.set('views', path.join(__dirname, 'views'));
app.use(cookieParser());
db.connect((error) => {
    if (error) {
        console.log(error)
    } else {
        console.log("connected");
    }
})


//define router
/*app.use('/', require('./routes/pages'));*/
app.use('/', require('./routes/pages'));
app.use('/auth', require('./routes/auth'));
app.use('/updateprofileadmin', require('./routes/updateprofileadmin'));

app.use('/addhotel', require('./routes/addhotel'));
app.use('/updatehotel', require('./routes/updatehotel'));
app.use('/detailhotel', require('./routes/detailhotel'));
app.use('/addroom', require('./routes/addroom'));
app.use('/updateroom', require('./routes/updateroom'));
app.use('/flightlist', require('./routes/flightlist'));
app.use('/addflight', require('./routes/addflight'));
app.use('/updateflight', require('./routes/updateflight'));
app.use('/cruiselist', require('./routes/cruiselist'));
app.use('/addcruise', require('./routes/addcruise'));
app.use('/updatecruise', require('./routes/updatecruise'));
app.use('/detailcruise', require('./routes/detailcruise'));
app.use('/reservationlist', require('./routes/reservationlist'));
app.use('/reservationflight', require('./routes/reservationflight'));
app.use('/reservationcruise', require('./routes/reservationcruise'));
app.use('/reservationhouse', require('./routes/reservationhouse'));
app.use('/reservationsejour', require('./routes/reservationsejour'));
app.use('/confirmroom', require('./routes/confirmroom'));
app.use('/confirmflight', require('./routes/confirmflight'));
app.use('/confirmcruise', require('./routes/confirmcruise'));
app.use('/confirmhouse', require('./routes/confirmhouse'));
app.use('/confirmsejour', require('./routes/confirmsejour'));
app.use('/addhouse', require('./routes/addhouse'));
app.use('/updatehouse', require('./routes/updatehouse'));
app.use('/detailhouse', require('./routes/detailhouse'));
app.use('/addsejour', require('./routes/addsejour'));
app.use('/updatesejour', require('./routes/updatesejour'));
app.use('/detailsejour', require('./routes/detailsejour'));
app.use('/updateclient', require('./routes/updateclient'));
app.use('/', require('./routes/barcharthouse'));
app.use('/', require('./routes/barchartpackage'));
app.use('/', require('./routes/barchartvol'));
app.use('/', require('./routes/barchartcruise'));
app.use('/', require('./routes/barchartclient'));
app.use('/', require('./routes/barcharthotel'));
app.use('/forgotpassword', require('./routes/forgotpassword'));
app.set('views', __dirname + '/views');
const authController = require('./Controller/auth');

app.get('/adminprofile', authController.isLoggedInn, function(req, res) {
    res.render('adminprofile', { admin: req.user });
});


app.get('/adminhome', (req, res) => {
    let sql = "SELECT * FROM client ";
    let query = db.query(sql, (err, rows) => {
        if (err) throw err;
        res.render('adminhome', { clients: rows });

    });
});
app.delete('/delet/:idclient', (req, res) => {
    const id = req.params.idclient;
    const sql = 'DELETE  FROM client WHERE idclient = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/');

    });
});
app.get('/search-client', function(req, res) {
    var name = req.query.nameclient;
    db.connect(function(error) {
        if (error) {
            console.log(error);
            res.send('There was an error with the database connection');
        } else {
            var sql = `SELECT * FROM client WHERE firstnameclient LIKE '%${name}%'`;
            db.query(sql, function(error, results) {
                if (error) {
                    console.log(error);
                    res.send('There was an error with the database query');
                } else {
                    results.forEach(function(row) {
                        row.datebirth = row.datebirth.toLocaleDateString('en-GB');
                    });
                    res.render('adminhome', { clients: results });
                }
            });
        }
    });
});
app.get('/adminhotel', (req, res) => {
    let sql = "SELECT * FROM hotel";
    let query = db.query(sql, (err, hotelRows) => {
        if (err) throw err;

        res.render('adminhotel', { hotels: hotelRows });
    });
});

app.delete('/delethotel/:idhotel', (req, res) => {
    const id = req.params.idhotel;
    const sql = 'DELETE  FROM hotel WHERE idhotel = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminhotel');

    });
});
app.post('/savehotel', (req, res) => {
    let data = {}
    const sql = 'DELETE  FROM hotel WHERE idhotel = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminhotel');

    });
});



//delet room to an hotel
app.delete('/deletroom/:idhotel/:idroom', (req, res) => {
    const id = req.params.idhotel;
    const idroom = req.params.idroom;
    const sql = 'DELETE FROM room WHERE idhotel = ? AND idroom = ?';
    let query = db.query(sql, [id, idroom], (err, result) => {
        if (err) throw err;
        let sqqql = "SELECT * FROM hotel WHERE idhotel=?";
        let sqql = "SELECT * FROM room WHERE idhotel=?";
        let data = {}; // create an empty object to hold both sets of data

        db.query(sqqql, [id], (err, rows) => {
            if (err) throw err;
            data.hotels = rows; // add 'clients' data to the object
            db.query(sqql, [id], (err, Rows) => {
                if (err) throw err;
                data.rooms = Rows; // add 'rooms' data to the object
                res.render('admindetailhotel', data); // render the object
            });
        });

    });
});
app.get('/search-hotel', function(req, res) {
    var name = req.query.nomhotel;
    db.connect(function(error) {
        if (error) {
            console.log(error);
            res.send('There was an error with the database connection');
        } else {
            var sql = `SELECT * FROM hotel WHERE nomhotel LIKE '%${name}%'`;
            db.query(sql, function(error, results) {
                if (error) {
                    console.log(error);
                    res.send('There was an error with the database query');
                } else {
                    res.render('adminhotel', { hotels: results });
                }
            });
        }
    });
});
app.get('/search-cruise', function(req, res) {
    var name = req.query.destination;
    db.connect(function(error) {
        if (error) {
            console.log(error);
            res.send('There was an error with the database connection');
        } else {
            var sql = `SELECT * FROM billet WHERE destination LIKE '%${name}%'`;
            db.query(sql, function(error, results) {
                if (error) {
                    console.log(error);
                    res.send('There was an error with the database query');
                } else {
                    res.render('admincruise', { cruises: results });
                }
            });
        }
    });
});
/*delet ticket flight*/
app.delete('/deletflight/:idbillet', (req, res) => {
    const id = req.params.idbillet;

    const sql = 'DELETE FROM billetvol WHERE idbillet = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        const sqlq = 'DELETE FROM billet WHERE idbillet = ?';

        // Execute the query with the billetId and matricule data
        db.query(sqlq, [id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error adding flight ticket to databasenn');
            }

            let sqql = `SELECT b.*, bv.idbilletvol, bv.numeroflight ,bv.firstclassprice ,bv.businessclassprice ,bv.economiqueclassprice  FROsM billet b
            JOIN billetvol bv ON b.idbillet = bv.idbillet
            WHERE b.type = ?`;
            db.query(sqql, ['vol'], (err, rows) => {
                if (err) throw err;
                flights = rows.map(row => {
                    // Check if date values are not undefined before formatting
                    if (row.datedepart) {
                        row.datedepart = row.datedepart.toLocaleDateString();
                    }
                    if (row.datearrive) {
                        row.datearrive = row.datearrive.toLocaleDateString();
                    }

                    return row;
                });
                res.render('adminflight', { flights });
            });
        });
    });
});


/*delet ticket flight*/
app.delete('/deletcruise/:idbillet', (req, res) => {
    const id = req.params.idbillet;

    const sql = 'DELETE FROM billetcruise WHERE idbillett = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        const sqlq = 'DELETE FROM billet WHERE idbillet = ?';

        // Execute the query with the billetId and matricule data
        db.query(sqlq, [id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Error adding flight ticket to databasenn');
            }

            let sqql = `SELECT b.*, bc.idbilletcruise, bc.numerocruise , bc.exterieure , bc.interieure , bc.suite ,bc.itineraire ,bc.description FROM billet b
            JOIN billetcruise bc ON b.idbillet = bc.idbillett
            WHERE b.type = ?`;
            db.query(sqql, ['cruise'], (err, rows) => {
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
});
/*delet reservation room déja confirmé */
app.delete('/deletresroom/:idreservationroom', (req, res) => {
    const id = req.params.idreservationroom;

    const sqqql = 'DELETE FROM reservationroom WHERE idreservationroom = ?';
    let query = db.query(sqqql, [id], (err, result) => {
        if (err) throw err;


        res.redirect('/reservationlist');
    });
});
/*delet reservation flght confirmé */
app.delete('/deletresflight/:idresarvationvol', (req, res) => {
    const id = req.params.idresarvationvol;

    const sqqql = 'DELETE FROM resarvationvol WHERE idresarvationvol= ?';
    let query = db.query(sqqql, [id], (err, result) => {
        if (err) throw err;


        res.redirect('/reservationflight');
    });
});
/*delet reservation flght confirmé */
app.delete('/deletrescruise/:idresarvationcruise', (req, res) => {
    const id = req.params.idresarvationcruise;

    const sqqql = 'DELETE FROM resarvationcruise WHERE idresarvationcruise= ?';
    let query = db.query(sqqql, [id], (err, result) => {
        if (err) throw err;


        res.redirect('/reservationcruise');
    });
});
/*delet reservation house confirmé */
app.delete('/deletreshouse/:idreservationhouse', (req, res) => {
    const id = req.params.idreservationhouse;

    const sqqql = 'DELETE FROM reservationhouse WHERE idreservationhouse= ?';
    let query = db.query(sqqql, [id], (err, result) => {
        if (err) throw err;

        res.redirect('/reservationhouse')

    });
});
/*delet reservation sejour confirmé */
app.delete('/deletressejour/:idresarvationsejour', (req, res) => {
    const id = req.params.idresarvationsejour;

    const sqqql = 'DELETE FROM resarvationsejour WHERE idresarvationsejour= ?';
    let query = db.query(sqqql, [id], (err, result) => {
        if (err) throw err;

        res.redirect('/reservationsejour')

    });
});

app.get('/adminhouse', (req, res) => {
    let sql = "SELECT * FROM house";
    let query = db.query(sql, (err, houseRows) => {
        if (err) throw err;
        res.render('adminhouse', { houses: houseRows });
    });
});

app.delete('/deletehouse/:idhouse', (req, res) => {
    const id = req.params.idhouse;
    const sql = 'DELETE FROM house WHERE idhouse = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminhouse');
    });
});

app.post('/savehouse', (req, res) => {
    let data = {}
    const sql = 'DELETE FROM house WHERE idhouse = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminhouse');
    });
});
app.get('/search-house', function(req, res) {
    var name = req.query.villehouse;
    db.connect(function(error) {
        if (error) {
            console.log(error);
            res.send('There was an error with the database connection');
        } else {
            var sql = `SELECT * FROM house WHERE villehouse LIKE '%${name}%'`;
            db.query(sql, function(error, results) {
                if (error) {
                    console.log(error);
                    res.send('There was an error with the database query');
                } else {
                    res.render('adminhouse', { houses: results });
                }
            });
        }
    });
});
app.get('/adminsejour', (req, res) => {
    let sql = "SELECT * FROM sejour";
    let query = db.query(sql, (err, sejourRows) => {
        if (err) throw err;
        res.render('adminsejour', { sejours: sejourRows });
    });
});

app.delete('/deletesejour/:idsejour', (req, res) => {
    const id = req.params.idsejour;
    const sql = 'DELETE FROM sejour WHERE idsejour = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminsejour');
    });
});

app.post('/savesejour', (req, res) => {
    let data = {}
    const sql = 'DELETE FROM sejour WHERE idsejour = ?';
    let query = db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminsejour');
    });
});
app.get('/search-sejour', function(req, res) {
    var name = req.query.namesejour;
    db.connect(function(error) {
        if (error) {
            console.log(error);
            res.send('There was an error with the database connection');
        } else {
            var sql = `SELECT * FROM sejour WHERE namesejour LIKE '%${name}%'`;
            db.query(sql, function(error, results) {
                if (error) {
                    console.log(error);
                    res.send('There was an error with the database query');
                } else {
                    res.render('adminsejour', { sejours: results });
                }
            });
        }
    });
});

app.get('/adminmessages', (req, res) => {
    let sql = "SELECT * FROM message";
    let query = db.query(sql, (err, messageeRows) => {
        if (err) throw err;
        res.render('adminmessages', { messages: messageeRows });
    });
});

app.delete('/deletemessage/:idmessage', (req, res) => {
    const id = req.params.idmessage;
    const sql = 'DELETE FROM message WHERE idmessage = ?';
    db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminmessages');
    });
});


app.post('/savemessage', (req, res) => {
    const id = req.body.idmessage;
    const sql = 'DELETE FROM message WHERE idmessage = ?';
    db.query(sql, [id], (err, result) => {
        if (err) throw err;
        res.redirect('/adminmessages');
    });
});











app.listen(5001, () => {
    console.log("server started on port 5000 o;n port 5002 on port");
});