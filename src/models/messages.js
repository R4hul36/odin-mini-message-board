const pool = require('./db.js')


const getMessages = async () => {
    const messages = await pool.query(
        'SELECT * FROM messages ORDER BY added DESC'
    ) 
    console.log(messages)
    return messages.rows
}

const addMessage = async (msg) => {
    const {id, username, text, added} = msg
    const sql = ' INSERT INTO messages (id ,username, text, added) VALUES ($1, $2, $3, $4)'
    await pool.query(sql, [id, username, text, added])
}

module.exports = {getMessages, addMessage}