const updateroomControllers = require('../Controller/updateroom');
const express = require('express');
const router = express.Router();

// Handle the GET request to /updatehotel/adminupdatehotel/:idhotel
router.get('/', updateroomControllers.adminUpdateRoom);

router.post('/adminupdateroom', updateroomControllers.updateroomfunction);



module.exports = router;