import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './TopScorers.scss';

const TopScorers = () => {
  const [topScorers, setTopScorers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getTopScorers = async () => {
      try {
        const result = await axios.get('http://localhost:3000/stats/topScorers');
        console.log(result.data, 'данные');
        setTopScorers(result.data);
      } catch (error) {
        console.error(error, 'Ошибка при получении бомбардиров');
        setError('Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    };

    getTopScorers();
  }, []);

  const getRankClass = (index) => {
    if (index === 0) return 'top-scorers__rank--gold';
    if (index === 1) return 'top-scorers__rank--silver';
    if (index === 2) return 'top-scorers__rank--bronze';
    return '';
  };

  const getInitials = (firstName, lastName) => {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  };

  if (loading) {
    return (
      <div className="top-scorers">
        <div className="top-scorers__loading">
          <div className="top-scorers__loading-spinner"></div>
          <p>Загрузка данных...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="top-scorers">
        <div className="top-scorers__error">
          {error}
        </div>
      </div>
    );
  }

  if (topScorers.length === 0) {
    return (
      <div className="top-scorers">
        <div className="top-scorers__empty">
          Нет данных о бомбардирах
        </div>
      </div>
    );
  }

  return (
    <div className="top-scorers">
      <div className="top-scorers__header">
        <h1>Лучшие бомбардиры</h1>
        <p>Топ-50 игроков по количеству забитых голов</p>
      </div>

      <div className="top-scorers__table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Игрок</th>
              <th>Команда</th>
              <th>Матчи</th>
              <th>Голы</th>
            </tr>
          </thead>
          <tbody>
            {topScorers.map((player, index) => (
              <tr key={player.id}>
                <td>
                  <span className={`top-scorers__rank ${getRankClass(index)}`}>
                    {index + 1}
                  </span>
                </td>
                <td>
                  <div className="top-scorers__player">
                    <div className="top-scorers__player-avatar">
                      {getInitials(player.first_name, player.last_name)}
                    </div>
                    <div className="top-scorers__player-info">
                      <span className="top-scorers__player-info-name">
                        {player.first_name} {player.last_name}
                      </span>
                      <span className="top-scorers__player-info-age">
                        {player.age} лет
                      </span>
                    </div>
                  </div>
                </td>
                <td>
                  <span className="top-scorers__team">{player.team_name}</span>
                </td>
                <td>
                  <span className="top-scorers__stat">{player.played_games}</span>
                </td>
                <td>
                  <span className="top-scorers__goals">
                    {player.scores}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TopScorers;