import { pool } from "../db/pool.js";

export const createGame = async (req, res) => {
    try {
        const { match_id, team_1_id, team_2_id } = req.body;

        const result = await pool.query('INSERT INTO games (match_id, team_1_id, team_2_id) VALUES ($1, $2, $3) RETURNING *',
            [match_id, team_1_id, team_2_id]
        );

        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error(error, 'Ошибка сервера при создании игры')
        return res.status(500).json({ error: 'Ошибка сервера при создании игры' })
    }
}

export const getTeamsFromMatch = async (req, res) => {
    try {
        const { id } = req.params;


        const query = `
            SELECT 
                g.id as game_id,
                t1.id as team_1_id,
                t1.team_name as team_1_name,
                t2.id as team_2_id,
                t2.team_name as team_2_name
            FROM games g
            LEFT JOIN teams t1 ON g.team_1_id = t1.id
            LEFT JOIN teams t2 ON g.team_2_id = t2.id
            WHERE g.id = $1
        `;

        const result = await pool.query(query, [id]);

        console.log(result.rows[0])
        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error(error, 'Ошибка сервера при получении игры')
    }
}

export const addTeamsScoreInGame = async (req, res) => {
    try {
        const { id } = req.params;
        const { team_1_score, team_2_score, winner_team_id } = req.body;

        console.log(id)
        const query = `
            UPDATE games
            SET team_1_score = $1,
                team_2_score = $2,
                winner_team_id = $3
            WHERE id = $4
            RETURNING *
        `;

        const result = await pool.query(query, [team_1_score, team_2_score, winner_team_id, id]);

        console.log(result.rows[0]);
        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка сервера при добавлении счета', error);
        return res.status(500).json({ error: 'Ошибка сервера при добавлении счета' })
    }
}

export const getGamesInMatch = async (req, res) => {
    try {
        const { id } = req.params;

        const query =  `
            SELECT 
                g.id as game_id,
                g.match_id,
                t1.id as team_1_id,
                t1.team_name as team_1_name,
                g.team_1_score,
                t2.id as team_2_id,
                t2.team_name as team_2_name,
                g.team_2_score,
                g.winner_team_id
            FROM games g 
            JOIN teams t1 ON g.team_1_id = t1.id
            JOIN teams t2 ON g.team_2_id = t2.id
            WHERE g.match_id = $1
            ORDER BY g.created_at DESC;
        `

        const result = await pool.query(query, [id]);

        return res.status(200).json({message: result.rows});
    
    } catch (error) {
        console.error(error, 'Ошибка сервера при получении игры матча')
        return res.status(500).json({error: 'Ошибка сервера при получении игры матча'});
    }

}

