const multer = require('multer')

// ALmacenamiento en memoria
const storage = multer.memoryStorage()
const upload = multer({ storage })

module.exports = upload