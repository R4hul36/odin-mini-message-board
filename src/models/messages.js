const pool = require('./db.js')


const getMessages = async () => {
    const messages = await pool.query(
        'SELECT * FROM messages'
    ) 
    console.log(messages)
    return messages.rows
}

module.exports = getMessages