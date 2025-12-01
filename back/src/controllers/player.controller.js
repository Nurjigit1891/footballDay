import { pool } from "../db/pool.js"

export const getPlayers = async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM players');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        console.log('Ошибка при получении игроков')
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

export const createPlayer = async (req, res) => {
    try {
        const { first_name, last_name, age, team_id } = req.body;

        const result = await pool.query('INSERT INTO players (first_name, last_name, age, team_id) VALUES ($1,$2,$3,$4) RETURNING *',
            [first_name, last_name, age, team_id]
        );

        return res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        console.log('Ошибка сервера при создании игрока');
        return res.status(500).json({ error: 'Ошибка сервера при создании игрока' })
    }
}

export const updatePlayer = async (req, res) => {
    try {
        const id = req.params.id;
        const { first_name, last_name, age, team_id } = req.body;

        const result = await pool.query('UPDATE players SET first_name=$1, last_name=$2, age=$3, team_id=$4 WHERE id=$5 RETURNING *',
            [first_name, last_name, age, team_id, id]
        );

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        console.log('Ошибка сервера при обновлении игрока');
        res.status(500).json({ error: 'Ошибка сервера при обновлении игрока' })
    }
}

export const deletePlayer = async (req, res) => {
    try {
        const id = req.params.id;
        await pool.query('DELETE FROM players WHERE id=$1', [id]);
        res.json({ status: "deleted" });

    } catch (error) {
        console.error(error);
        console.log('Ошибка при удалении игрока');
        res.status(500).json({ error: 'Ошибка при удалении игрока' })
    }
}