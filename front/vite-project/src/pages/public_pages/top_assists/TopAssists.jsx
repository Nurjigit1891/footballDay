import axios from 'axios';
import React, { useEffect, useState } from 'react';
import './TopAssists.scss';

const TopAssists = () => {
  const [topAssists, setTopAssists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getTopAssists = async () => {
      try {
        const result = await axios.get('http://localhost:3000/stats/topAssists');
        console.log(result.data, 'данные');
        setTopAssists(result.data);
      } catch (error) {
        console.error(error, 'Ошибка при получении бомбардиров');
        setError('Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    };

    getTopAssists();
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

  if (topAssists.length === 0) {
    return (
      <div className="top-scorers">
        <div className="top-scorers__empty">
          Нет данных о ассистентах
        </div>
      </div>
    );
  }

  return (
    <div className="top-scorers">
      <div className="top-scorers__header">
        <h1>Лучшие ассистенты</h1>
        <p>Топ-50 игроков по количеству результативных передач</p>
      </div>

      <div className="top-scorers__table">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Игрок</th>
              <th>Команда</th>
              <th>Матчи</th>
              <th>Ассисты</th>
            </tr>
          </thead>
          <tbody>
            {topAssists.map((player, index) => (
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
                    {player.assists}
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

export default TopAssists;