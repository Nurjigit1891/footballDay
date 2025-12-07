import { pool } from "../db/pool.js";

export const getTopScorers = async (req, res) => {
    try {
        const query = `
            SELECT 
                p.id, 
                p.first_name, 
                p.last_name, 
                p.age, 
                p.played_games, 
                p.scores, 
                t.team_name
            FROM players p
            JOIN teams t ON p.team_id = t.id
            ORDER BY p.scores DESC
            LIMIT 50
        `;

        const result = await pool.query(query);
        console.log(result.rows)
        res.status(200).json(result.rows);

    } catch (error) {
        console.error('Ошибка сервера при получении бомбардиров:', error);
        res.status(500).json({ error: 'Ошибка сервера при получении бомбардиров', details: error.message });
    }
};


export const getTopAssists = async (req, res) => {
    try {
        const query = `
            SELECT 
                p.id,
                p.first_name,
                p.last_name,
                p.age,
                p.played_games,
                p.assists,
                t.team_name
            FROM players p 
            JOIN teams t ON p.team_id = t.id
            ORDER BY p.assists DESC
            LIMIT 50
        `

        const result = await pool.query(query);
        res.status(200).json(result.rows)
    } catch (error) {
        console.error('Ошибка сервера при получении ассистентов:', error);
        res.status(500).json({ error: 'Ошибка сервера при получении ассистентов', details: error.message });
    }
}