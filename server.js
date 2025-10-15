import Fastify from "fastify";
import pkg from 'pg'

const { Pool } = pkg

// crio uma pool para linkar com o banco de dados
const pool = new Pool({
    user: 'local',
    host: 'localhost',
    database: 'FROTAS',
    password: '12345',
    port: '5432'
})

const server = Fastify()

// Motorista

// async porque demora para o banco de dados buscar as info
// req é os dados da requisição
server.get('/motoristas', async (req, reply) => {

    try {
        const resultado = await pool.query('SELECT * FROM MOTORISTA')
        reply.status(200).send(resultado.rows)
    } catch(e){
        reply.status(500).send({ error: e.message })
    }
})

server.post('/motoristas', async (req, reply) => {
    const { nome, cnh, cidade } = req.body

    try {
        const resultado = await pool.query(
            'INSERT INTO MOTORISTA (NOME, CNH, CIDADE) VALUES ($1, $2, $3) RETURNING *',
            [nome, cnh, cidade]
        )
        reply.status(200).send(resultado.rows[0])
    } catch(e) {
        reply.status(500).send({ error: e.message })
    }
})

// Editar

server.put('/motoristas/:id', async (req, reply) => {
    const { nome, cidade } = req.body
    const id = req.params.id

    try {
        const resultado = await pool.query(
            'UPDATE MOTORISTA SET nome=$1, cidade=$2 WHERE id_motorista=$3 RETURNING *',
            [nome, cidade, id]
        )
        reply.status(200).send(resultado.rows[0])
    } catch(e) {
        reply.status(500).send({ error: e.message })
    }
})

// Deletar

server.delete('/motoristas/:id', async (req, reply) => {
    const id = req.params.id

    try {
        await pool.query('DELETE FROM MOTORISTA WHERE id_motorista=$1', [id])
        reply.send({ message: 'Motorista deletado.'})
    } catch(e) {
        reply.send({ error: e.message })
    }
})


// Telefone

server.get('/telefones', async (req, reply) => {

    try {
        const resultado = await pool.query('SELECT * FROM TELEFONE')
        reply.status(200).send(resultado.rows)
    } catch(e) {
        reply.status(500).send({ error: e.message })
    }
})

server.post('/telefones', async (req, reply) => {
    const { numero, id_motorista } = req.body

    try {
        const resultado = await pool.query(
            'INSERT INTO TELEFONE (NUMERO, ID_MOTORISTA) VALUES ($1, $2) RETURNING *',
            [numero, id_motorista]
        )
        reply.status(200).send(resultado.rows[0])
    } catch(e) {
        reply.status(500).send({ error: e.message })
    }
})

// Editar telefone

server.put('/telefones/:id', async (req, reply) => {
    const { numero, id_motorista } = req.body
    const id = req.params.id

    try {
        const resultado = await pool.query(
            'UPDATE TELEFONE SET numero=$1, id_motorista=$2 WHERE id_telefone=$3 RETURNING *',
            [numero, id_motorista]
        )
        reply.status(200).send(resultado.rows[0])
    } catch(e) {
        reply.status(500).send({ error: e.message})
    }
})

server.listen({
    port: 4000,
    host: "0.0.0.0"
})