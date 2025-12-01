import React, { useEffect, useState } from 'react'
import './CreateGame.scss'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const CreateGame = () => {
  const { matchId } = useParams();
  const navigate = useNavigate();

  const [teams, setTeams] = useState({});
  const [selectedTeams, setSelectedTeams] = useState([]);
  const [isBtnAble, setIsBtnAble] = useState(false);
  const [games, setGames] = useState([]);

  const handleCheckBoxChange = (teamId) => {
    setSelectedTeams(prev => {
      let updated;

      if (prev.includes(teamId)) {
        updated = prev.filter(id => id !== teamId);
      } else {
        if (prev.length < 2) {
          updated = [...prev, teamId];
        } else {
          updated = prev;
        }
      }

      setIsBtnAble(updated.length === 2);
      return updated;
    });
  };

  useEffect(() => {
    const getGamesInMatch = async () => {
      const response = await axios.get(`http://localhost:3000/games/getGamesInMatch/${matchId}`);
      setGames(response.data.message);
    }
    getGamesInMatch()
  }, [matchId])

  const handleClick = async () => {
    if (selectedTeams.length !== 2) {
      alert("Выберите две команды");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/games/createGame", {
        match_id: matchId,
        team_1_id: selectedTeams[0],
        team_2_id: selectedTeams[1],
      });

      console.log("Игра создана:", response.data);
      navigate(`createEvent/${response.data.id}`);
    } catch (error) {
      console.error("Ошибка создания игры:", error);
    }
  };

  useEffect(() => {
    const getTeamsFromMatches = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/matches/getTeams/${matchId}`
        );
        setTeams(response.data);
      } catch (error) {
        console.error("Ошибка получения команд:", error);
      }
    };

    getTeamsFromMatches();
  }, [matchId]);

  return (
    <div className='createGame'>
      <div className="game-header">
        <h1>Создать новую игру</h1>
        <p>Выберите две команды из списка для начала игры</p>
        <p>Матч ID: {matchId}</p>
      </div>

      <div className="footer">
        {[
          { key: 'team_1', id: teams.team_1_id, name: teams.team_1_name },
          { key: 'team_2', id: teams.team_2_id, name: teams.team_2_name },
          { key: 'team_3', id: teams.team_3_id, name: teams.team_3_name },
          { key: 'team_4', id: teams.team_4_id, name: teams.team_4_name },
        ].map(team =>
          team.id && (
            <label key={team.key} className="team-select">
              <input
                type="checkbox"
                checked={selectedTeams.includes(team.id)}
                onChange={() => handleCheckBoxChange(team.id)}
                disabled={selectedTeams.length >= 2 && !selectedTeams.includes(team.id)}
              />
              {team.name}
            </label>
          )
        )}

        <button disabled={!isBtnAble} onClick={handleClick}>
          Создать игру
        </button>
      </div>

      {games && games.length > 0 && (
        <div className="games-list-section">
          <h2>Завершенные игры</h2>
          <div>
            {games.map((game, index) => (
              <div key={index} className='gameBlock'>
                <div className="team1">
                  <p>{game.team_1_name}</p>
                  <p>{game.team_1_score}</p>
                </div>
                <div className="team2">
                  <p>{game.team_2_name}</p>
                  <p>{game.team_2_score}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(!games || games.length === 0) && (
        <div className="empty-state">
          <p>Пока нет завершенных игр</p>
        </div>
      )}
    </div>
  )
}

export default CreateGame