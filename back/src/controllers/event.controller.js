import { pool } from "../db/pool.js";

export const createEvent = async (req, res) => {
    try {
        const { game_id, player_id, event_type } = req.body;

        const query = `
            INSERT INTO events (game_id, player_id, event_type, event_time)
            VALUES ($1, $2, $3, NOW())
            RETURNING *
        `;

        const result = await pool.query(query, [game_id, player_id, event_type]);

        res.status(201).json({
            message: 'Событие создано',
            event: result.rows[0]
        });
    } catch (error) {
        console.error('Ошибка при создании события:', error);
        res.status(500).json({ error: 'Ошибка сервера' });
    }
};

// Массовое создание событий
export const createEvents = async (req, res) => {
    const client = await pool.connect();

    // Маппинг типа события на поле статистики игрока
    const fieldMap = {
        goal: 'scores',
        assist: 'assists',
        yellow_card: 'yellow_cards',
        red_card: 'red_cards'
    };
 
    try {
        const { events, players } = req.body;

        
        if (!events || !Array.isArray(events) || events.length === 0) {
            return res.status(400).json({ error: 'Не переданы события' });
        }

        // Начинаем транзакцию
        await client.query('BEGIN');

        const createdEvents = [];

        // Вспомогательная функция для обновления статистики игрока
        const updatePlayerStats = async (player_id, event_type) => {
            const fieldToUpdate = fieldMap[event_type];
            if (!fieldToUpdate) return; // если событие не влияет на статистику
            await client.query(
                `UPDATE players SET ${fieldToUpdate} = ${fieldToUpdate} + 1 WHERE id = $1`,
                [player_id]
            );
        };


        // Вспомогательная функция для обновление счета сыгранных матчей
        const updatePlayedGames = async (players, game_id) => {
            try {
                const playerIds = players.map(p => p.id);
                await client.query(
                    `update players set played_games = played_games + 1 where id = ANY($1)`,
                    [playerIds]
                );

                for(const player of players) {
                    await client.query(`
                        insert into player_games (player_id, game_id) values ($1, $2)
                        on conflict (player_id, game_id) do nothing 
                    `, [player.id, game_id]);
                }


            } catch (error) {
                console.error('Ошибка обновления игр:', error);
                throw error; // Не глушим ошибки!
            }
        }

        await updatePlayedGames(players)
        

        // Основной цикл обработки событий
        for (const event of events) {
            const { game_id, player_id, event_type } = event;

            // Вставляем событие
            const { rows } = await client.query(
                `INSERT INTO events (game_id, player_id, event_type, event_time)
                 VALUES ($1, $2, $3, NOW())
                 RETURNING *`,
                [game_id, player_id, event_type]
            );
            createdEvents.push(rows[0]);

            // Обновляем статистику игрока
            await updatePlayerStats(player_id, event_type);

        }

        // Коммитим транзакцию
        await client.query('COMMIT');

        res.status(201).json({
            message: `${createdEvents.length} событий успешно созданы`,
            events: createdEvents
        });

    } catch (error) {
        await client.query('ROLLBACK');
        console.error('Ошибка при создании событий:', error);
        res.status(500).json({ error: 'Ошибка сервера при создании событий' });
    } finally {
        client.release();
    }
};


export const getPlayersFromMatch = async (req, res) => {
    try {
        const { id } = req.params;

        const query = `
            SELECT 
                p.id,
                p.first_name,
                p.team_id,
                t.team_name
            FROM games m
            JOIN players p ON (p.team_id = m.team_1_id OR p.team_id = m.team_2_id)
            JOIN teams t ON p.team_id = t.id
            WHERE m.id = $1
            ORDER BY t.team_name, p.first_name
        `;

        const result = await pool.query(query, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Игроки не найдены' });
        }

        // Группировка игроков по командам
        const team1Players = result.rows.filter(p => p.team_id === result.rows[0]?.team_id);
        const team2Players = result.rows.filter(p => p.team_id !== result.rows[0]?.team_id);

        res.status(200).json({
            team1: {
                name: team1Players[0]?.team_name || '',
                players: team1Players
            },
            team2: {
                name: team2Players[0]?.team_name || '',
                players: team2Players
            }
        });
    } catch (error) {
        console.error('Ошибка сервера при получении игроков:', error);
        res.status(500).json({ error: 'Ошибка сервера при получении игроков' });
    }
};