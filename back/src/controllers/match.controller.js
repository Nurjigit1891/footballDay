import { pool } from "../db/pool.js";

export const createMatch = async (req, res) => {
    try {
        const { played_date, team_1_id, team_2_id, team_3_id, team_4_id, author } = req.body;

        const result = await pool.query('INSERT INTO matches (played_date, team_1_id, team_2_id, team_3_id, team_4_id, author) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
            [played_date, team_1_id, team_2_id, team_3_id, team_4_id, author]
        );

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        console.log('Ошибка сервера при создании матча');
        res.status(500).json({ error: 'Ошибка сервера при создании матча' })
    }
}


export const searchTeams = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q || q.trim().length === 0) {
            return res.status(400).json({
                error: "Поисковый запрос не может быть пустым"
            });
        }

        const query = `
            SELECT id, team_name
            FROM teams
            WHERE team_name ILIKE $1
            ORDER BY team_name
            LIMIT 10
        `;

        const searchPattern = `${q}%`;
        const result = await pool.query(query, [searchPattern]);

        res.status(200).json(result.rows)
    } catch (error) {
        console.log('Ошибка сервера при поиске матча');
        console.error(error);
        return res.status(500).json({
            error: 'Ошибка сервера при поиске матча'
        })
    }
}

// match.controller.js
export const getTeamsFromMatch = async (req, res) => {
    try {
        const { id } = req.params;

        const query = `
            SELECT 
                m.id,
                m.played_date,
                t1.id as team_1_id,
                t1.team_name as team_1_name,
                t2.id as team_2_id,
                t2.team_name as team_2_name,
                t3.id as team_3_id,
                t3.team_name as team_3_name,
                t4.id as team_4_id,
                t4.team_name as team_4_name
            FROM matches m
            LEFT JOIN teams t1 ON m.team_1_id = t1.id
            LEFT JOIN teams t2 ON m.team_2_id = t2.id
            LEFT JOIN teams t3 ON m.team_3_id = t3.id
            LEFT JOIN teams t4 ON m.team_4_id = t4.id
            WHERE m.id = $1
        `;

        const result = await pool.query(query, [id]);

        if (!result.rows[0]) {
            return res.status(404).json({ error: 'Матч не найден' });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка получения матча:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};
