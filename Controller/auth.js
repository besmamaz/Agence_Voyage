const express = require("express");
const mysql = require("mysql");
const jwt = require("jsonwebtoken");
const path = require("path");
const bcrypt = require("bcryptjs");
const { promisify } = require("util");
const fileUpload = require('express-fileupload');
const dotenv = require("dotenv");
dotenv.config({ path: "./.env" });

const db = mysql.createConnection({
    hostname: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE
})

/*exports.login = async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.send('provide an email and password');    
      }
      db.query('SELECT * FROM admin WHERE emailadmin = ?', [email], async (err, results) => {
        if (err) {
          throw err; // handle the error here
        }
        if (!results || results.length === 0) {
          return res.send('Email or password is incorrect'); // handle the case where no results are found
        }
        const isMatch = await bcrypt.compare(password, results[0].passwordadmin);
        if (!isMatch) {
          return res.send('Email or password is incorrect'); // handle the case where the password does not match
        }
        const id = results[0].id;
        const token = jwt.sign({ id }, process.env.JWT_SECRET, {
          expiresIn: process.env.JWT_EXPIRES_IN
        });
        const cookieOptions = {
          expires: new Date(
            Date.now() + process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000
          ),
          httpOnly: true
        };
        res.cookie('AdminSave', token, cookieOptions);
        res.redirect('/adminhome');
      });    
    } catch (err) {
      console.log(err);
    }
  };
*/

exports.login = async(req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.send('provide an email and password');
        }

        db.query('SELECT * FROM admin WHERE emailadmin = ?', [email], async(err, results) => {
            if (err) {
                throw err; // handle the error here
            }
            if (!results || results.length === 0) {
                return res.send('Email or password is incorrect'); // handle the case where no results are found
            }
            const isMatch = await bcrypt.compare(password, results[0].passwordadmin);
            if (!isMatch) {
                return res.send('Email or password is incorrect'); // handle the case where the password does not match
            }

            const idadmin = results[0].idadmin;
            const token = jwt.sign({ idadmin }, process.env.JWT_SECRET, {
                expiresIn: process.env.JWT_EXPIRES_IN
            });
            const cookieOptions = {
                expires: new Date(
                    Date.now() + process.env.JWT_COOKIE_EXPIRES * 24 * 60 * 60 * 1000
                ),
                httpOnly: true
            };

            res.cookie('AdminSave', token, cookieOptions);
            res.redirect('/admindashboardclient');
        });
    } catch (err) {
        console.log(err);
    }
};

/*exports.register = (req, res) => {
    console.log(req.body);
    const { firstname, lastname,email,phone, password, birthday,passwordConfirm } = req.body;
    db.query('SELECT emailadmin, passwordadmin FROM admin WHERE emailadmin = ?', [email], async (err, results) => {
        if (err) {
            console.log(err);
        } else {
            if (results.length > 0) {
                res.send('The email is already in use');    
            } else if (password != passwordConfirm) {
                res.send('Passwords do not match');
            } else { 
            const hashedPassword = await bcrypt.hash(password, 10);    
            db.query('INSERT INTO admin SET ?', { firstnameadmin: firstname, lastnameadmin: lastname, emailadmin: email,phoneadmin:phone,datebirth:birthday, passwordadmin: hashedPassword }, (err, results) => {
                if (err) {
                    console.log(err);
                } else {
                    res.send('Admin registred');
                }
            })
         }
    }  
    })
}*/
// Define the getCurrentDate function
function getCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-based, so adding 1
    const day = String(now.getDate()).padStart(2, '0');

    const currentDate = `${year}-${month}-${day}`;
    return currentDate;
}

exports.register = async(req, res) => {
    console.log(req.body);
    const { firstname, lastname, email, phone, password, birthday, passwordConfirm } = req.body;

    // Calculate the current date using getCurrentDate()
    const currentDate = getCurrentDate();

    db.query('SELECT emailadmin, passwordadmin FROM admin WHERE emailadmin = ?', [email], async(err, results) => {
        if (err) {
            console.log(err);
        } else {
            if (results.length > 0) {
                res.send('The email is already in use');
            } else {
                const hashedPassword = await bcrypt.hash(password, 10);
                db.query('INSERT INTO admin SET ?', {
                    firstnameadmin: firstname,
                    lastnameadmin: lastname,
                    emailadmin: email,
                    phoneadmin: phone,
                    datebirth: birthday,
                    registrationdate: currentDate, // Store the registration date
                    passwordadmin: hashedPassword
                }, (err, results) => {
                    if (err) {
                        console.log(err);
                    } else {
                        res.send('Admin registered');
                    }
                });
            }
        }
    });
};



exports.isLoggedIn = async(req, res, next) => {
    if (req.cookies.userSave) {
        try {
            // 1. Verify the token
            const decoded = await promisify(jwt.verify)(req.cookies.userSave, process.env.JWT_SECRET);
            console.log(decoded);

            // 2. Check if the user still exist
            db.query('SELECT * FROM admin WHERE idadmin = ?', [decoded.id], (err, results) => {
                console.log(results);
                if (!results) {
                    return next();
                }
                req.user = results[0];
                return next();
            });
        } catch (err) {
            console.log(err)
            return next();
        }
    } else {
        next();
    }
}

exports.isLoggedInn = async(req, res, next) => {
    if (req.cookies.AdminSave) { // changed from userSave to AdminSave
        try {
            // 1. Verify the token
            const decoded = await promisify(jwt.verify)(req.cookies.AdminSave, process.env.JWT_SECRET);
            // 2. Check if the admin still exists
            db.query("SELECT * FROM admin WHERE idadmin = ?", [decoded.idadmin], (err, results) => {
                if (err) {
                    return next(err);
                }
                if (!results || results.length === 0) {
                    return next();
                }
                req.user = results[0];
                const admin = req.user; // Define admin variable using the logged in admin's information     
                admin.datebirth = admin.datebirth.toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                });
                res.render('adminprofile', { admin });
            });
        } catch (err) {
            console.log(err);
            return next();
        }
    } else {
        next();
    }
};

exports.logout = (req, res) => {
    res.cookie('AdminSave', 'logout', {
        expires: new Date(Date.now() + 2 * 1000),
        httpOnly: true
    });
    res.status(200).redirect("/");
}