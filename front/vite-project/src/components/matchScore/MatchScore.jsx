import React, { useState } from 'react';
import './MatchScore.css'; // Подключаем стили

const MatchScore = ({ teams, gameId, onSave }) => {
  // 1. Стейт для счета (начало 0:0)
  const [scores, setScores] = useState({
    team1: 0,
    team2: 0
  });

  // 2. Функция изменения счета (+1 или -1)
  const handleScoreChange = (teamKey, delta) => {
    setScores((prev) => {
      const newValue = prev[teamKey] + delta;
      // Защита: счет не может быть меньше 0
      return {
        ...prev,
        [teamKey]: newValue < 0 ? 0 : newValue
      };
    });
  };

  // 3. Подготовка данных и передача "наверх"
  const handleSaveClick = () => {
    // Формируем структуру данных для базы
    const payload = {
      game_id: gameId,
      result: [
        {
          // Берем ID из объекта teams (убедись, что в базе есть team_1_id)
          team_id: teams.team_1_id || teams.id_1, // подстраховка по названию поля
          score: scores.team1,
          is_winner: scores.team1 > scores.team2,
          is_draw: scores.team1 === scores.team2
        },
        {
          team_id: teams.team_2_id || teams.id_2,
          score: scores.team2,
          is_winner: scores.team2 > scores.team1,
          is_draw: scores.team1 === scores.team2
        }
      ]
    };

    // Вызываем функцию родителя (если она передана)
    if (onSave) {
      onSave(payload);
    } else {
      console.warn("Функция onSave не передана в MatchScore!");
      console.log("Данные:", payload);
    }
  };

  return (
    <div className="match-card">
      <div className="match-header">
        <span className="game-label">Игра #{gameId}</span>
      </div>

      <div className="scoreboard-container">
        {/* === Команда 1 === */}
        <div className="team-section">
          <h3 className="team-title">{teams.team_1_name}</h3>
          
          <div className="controls">
            <button 
              className="btn-circle minus"
              onClick={() => handleScoreChange('team1', -1)}
            >
              −
            </button>
            
            <div className="score-display">{scores.team1}</div>
            
            <button 
              className="btn-circle plus"
              onClick={() => handleScoreChange('team1', 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* === Разделитель === */}
        <div className="versus-divider">:</div>

        {/* === Команда 2 === */}
        <div className="team-section">
          <h3 className="team-title">{teams.team_2_name}</h3>
          
          <div className="controls">
            <button 
              className="btn-circle minus"
              onClick={() => handleScoreChange('team2', -1)}
            >
              −
            </button>
            
            <div className="score-display">{scores.team2}</div>
            
            <button 
              className="btn-circle plus"
              onClick={() => handleScoreChange('team2', 1)}
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="match-footer">
        <button className="save-button" onClick={handleSaveClick}>
          💾 Сохранить счет
        </button>
      </div>
    </div>
  );
};

export default MatchScore;