import express from 'express'
import cors from 'cors';
import playerRouter from './src/routes/player.routes.js';
import matchRouter from './src/routes/match.routes.js';
import teamRouter from './src/routes/team.routes.js';
import gameRouter from './src/routes/game.routes.js';
import eventRouter from './src/routes/event.routes.js';
import statRouter from './src/routes/stat.routes.js'

const PORT = process.env.PORT || 3000;

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
}));

app.use(express.json());
app.use('/players', playerRouter);
app.use('/matches', matchRouter);
app.use('/teams', teamRouter);
app.use('/games', gameRouter);
app.use('/events', eventRouter);
app.use('/stats', statRouter);

app.get('/', (req,res) => {
    res.json({status: 'ok', timestamp: new Date().toISOString()});
});

app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`)
})

app.get('/ping', (req,res) => {
    res.send('pong')
})



