import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';
import './CreateMatch.scss';
import CreateEvent from '../createEvent/CreateEvent';
import CreateGame from '../createGame/CreateGame';
import { useNavigate } from 'react-router-dom';

const CreateMatch = () => {
  const [matchDate, setMatchDate] = useState('');
  const [author, setAuthor] = useState('');

  const navigate = useNavigate();

  const [isComplated, setIsComplated] = useState(false);

  // Состояния для команд
  const [team1, setTeam1] = useState(null);
  const [team2, setTeam2] = useState(null);
  const [team3, setTeam3] = useState(null);
  const [team4, setTeam4] = useState(null);

  // Поиск для каждой команды
  const [team1Search, setTeam1Search] = useState('');
  const [team2Search, setTeam2Search] = useState('');
  const [team3Search, setTeam3Search] = useState('');
  const [team4Search, setTeam4Search] = useState('');

  // Результаты поиска
  const [team1Results, setTeam1Results] = useState([]);
  const [team2Results, setTeam2Results] = useState([]);
  const [team3Results, setTeam3Results] = useState([]);
  const [team4Results, setTeam4Results] = useState([]);

  // Показывать ли результаты
  const [showTeam1Results, setShowTeam1Results] = useState(false);
  const [showTeam2Results, setShowTeam2Results] = useState(false);
  const [showTeam3Results, setShowTeam3Results] = useState(false);
  const [showTeam4Results, setShowTeam4Results] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  // Поиск команд по названию
  const searchTeams = async (query, setter) => {
    if (query.length < 1) {
      setter([]);
      return;
    }

    try {
      const response = await axios.get(`http://localhost:3000/teams/search?q=${query}`);
      setter(response.data);
      console.log(response.data)
    } catch (error) {
      console.error('Ошибка поиска команд:', error);
    }
  };

  // Обработчики поиска с debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      searchTeams(team1Search, setTeam1Results);
    }, 300);
    return () => clearTimeout(timer);
  }, [team1Search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchTeams(team2Search, setTeam2Results);
    }, 300);
    return () => clearTimeout(timer);
  }, [team2Search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchTeams(team3Search, setTeam3Results);
    }, 300);
    return () => clearTimeout(timer);
  }, [team3Search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchTeams(team4Search, setTeam4Results);
    }, 300);
    return () => clearTimeout(timer);
  }, [team4Search]);

  // Выбор команды
  const selectTeam = (team, teamNumber) => {
    switch (teamNumber) {
      case 1:
        setTeam1(team);
        setTeam1Search(team.team_name);
        setShowTeam1Results(false);
        break;
      case 2:
        setTeam2(team);
        setTeam2Search(team.team_name);
        setShowTeam2Results(false);
        break;
      case 3:
        setTeam3(team);
        setTeam3Search(team.team_name);
        setShowTeam3Results(false);
        break;
      case 4:
        setTeam4(team);
        setTeam4Search(team.team_name);
        setShowTeam4Results(false);
        break;
    }
  };

  // Очистка выбранной команды
  const clearTeam = (teamNumber) => {
    switch (teamNumber) {
      case 1:
        setTeam1(null);
        setTeam1Search('');
        setTeam1Results([]);
        break;
      case 2:
        setTeam2(null);
        setTeam2Search('');
        setTeam2Results([]);
        break;
      case 3:
        setTeam3(null);
        setTeam3Search('');
        setTeam3Results([]);
        break;
      case 4:
        setTeam4(null);
        setTeam4Search('');
        setTeam4Results([]);
        break;
    }
  };

  // Отправка формы
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!team1 || !team2 || !team3 || !team4) {
      Toastify({
        text: "⚠️ Выберите все 4 команды",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #f59e0b, #d97706)",
          borderRadius: "10px"
        }
      }).showToast();
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:3000/matches', {
        played_date: matchDate,
        team_1_id: team1.id,
        team_2_id: team2.id,
        team_3_id: team3.id,
        team_4_id: team4.id,
        author: author
      });

      console.log('Матч создан:', response.data);
      console.log('ID Матча: ', response.data.id)

      // Очистка формы
      setMatchDate('');
      setAuthor('');
      setTeam1(null);
      setTeam2(null);
      setTeam3(null);
      setTeam4(null);
      setTeam1Search('');
      setTeam2Search('');
      setTeam3Search('');
      setTeam4Search('');

      Toastify({
        text: "🎉 Матч успешно создан!",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #10b981, #059669)",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)"
        }
      }).showToast();

      navigate(`createGame/${response.data.id}` )


    } catch (error) {
      console.error('Ошибка создания матча:', error);

      Toastify({
        text: "❌ Ошибка при создании матча",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #ef4444, #dc2626)",
          borderRadius: "10px"
        }
      }).showToast();
    } finally {
      setIsLoading(false);
    }
  };

  return (


    <div className="create-match-page">
      {!isComplated ?
        (
          <div className="create-match-container">
            {/* Заголовок */}
            <div className="match-header">
              <div className="icon-wrapper">
                <span className="match-icon">⚽</span>
              </div>
              <h1>Создать новый матч</h1>
              <p>Заполните информацию о предстоящем матче</p>
            </div>
          
            {/* Форма */}
            <form onSubmit={handleSubmit} className="match-form">
              {/* Дата и автор */}
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="matchDate">
                    📅 Дата матча <span className="required">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    id="matchDate"
                    value={matchDate}
                    onChange={(e) => setMatchDate(e.target.value)}
                    required
                    className="input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="author">
                    👤 Автор <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="author"
                    placeholder="Ваше имя"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                    className="input"
                  />
                </div>
              </div>

              {/* Команды */}
              <div className="teams-section">
                <h3 className="section-title">🏆 Команды участники</h3>

                <div className="teams-grid">
                  {/* Команда 1 */}
                  <div className="form-group autocomplete-group">
                    <label>
                      Команда 1 <span className="required">*</span>
                    </label>
                    <div className="autocomplete-wrapper">
                      <input
                        type="text"
                        placeholder="Начните вводить название..."
                        value={team1Search}
                        onChange={(e) => {
                          setTeam1Search(e.target.value);
                          setShowTeam1Results(true);
                          if (!e.target.value) setTeam1(null);
                        }}
                        onFocus={() => setShowTeam1Results(true)}
                        className={`input ${team1 ? 'input-selected' : ''}`}
                      />
                      {team1 && (
                        <button
                          type="button"
                          className="clear-btn"
                          onClick={() => clearTeam(1)}
                        >
                          ✕
                        </button>
                      )}
                      {showTeam1Results && team1Results.length > 0 && !team1 && (
                        <div className="autocomplete-results">
                          {team1Results.map((team) => (
                            <div
                              key={team.id}
                              className="result-item"
                              onClick={() => selectTeam(team, 1)}
                            >
                              <span className="team-icon">⚽</span>
                              <span className="team-name">{team.team_name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {team1 && (
                      <div className="selected-badge">
                        ✓ Выбрано: <strong>{team1.team_name}</strong>
                      </div>
                    )}
                  </div>

                  {/* Команда 2 */}
                  <div className="form-group autocomplete-group">
                    <label>
                      Команда 2 <span className="required">*</span>
                    </label>
                    <div className="autocomplete-wrapper">
                      <input
                        type="text"
                        placeholder="Начните вводить название..."
                        value={team2Search}
                        onChange={(e) => {
                          setTeam2Search(e.target.value);
                          setShowTeam2Results(true);
                          if (!e.target.value) setTeam2(null);
                        }}
                        onFocus={() => setShowTeam2Results(true)}
                        className={`input ${team2 ? 'input-selected' : ''}`}
                      />
                      {team2 && (
                        <button
                          type="button"
                          className="clear-btn"
                          onClick={() => clearTeam(2)}
                        >
                          ✕
                        </button>
                      )}
                      {showTeam2Results && team2Results.length > 0 && !team2 && (
                        <div className="autocomplete-results">
                          {team2Results.map((team) => (
                            <div
                              key={team.id}
                              className="result-item"
                              onClick={() => selectTeam(team, 2)}
                            >
                              <span className="team-icon">⚽</span>
                              <span className="team-name">{team.team_name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {team2 && (
                      <div className="selected-badge">
                        ✓ Выбрано: <strong>{team2.team_name}</strong>
                      </div>
                    )}
                  </div>

                  {/* Команда 3 */}
                  <div className="form-group autocomplete-group">
                    <label>
                      Команда 3 <span className="required">*</span>
                    </label>
                    <div className="autocomplete-wrapper">
                      <input
                        type="text"
                        placeholder="Начните вводить название..."
                        value={team3Search}
                        onChange={(e) => {
                          setTeam3Search(e.target.value);
                          setShowTeam3Results(true);
                          if (!e.target.value) setTeam3(null);
                        }}
                        onFocus={() => setShowTeam3Results(true)}
                        className={`input ${team3 ? 'input-selected' : ''}`}
                      />
                      {team3 && (
                        <button
                          type="button"
                          className="clear-btn"
                          onClick={() => clearTeam(3)}
                        >
                          ✕
                        </button>
                      )}
                      {showTeam3Results && team3Results.length > 0 && !team3 && (
                        <div className="autocomplete-results">
                          {team3Results.map((team) => (
                            <div
                              key={team.id}
                              className="result-item"
                              onClick={() => selectTeam(team, 3)}
                            >
                              <span className="team-icon">⚽</span>
                              <span className="team-name">{team.team_name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {team3 && (
                      <div className="selected-badge">
                        ✓ Выбрано: <strong>{team3.team_name}</strong>
                      </div>
                    )}
                  </div>

                  {/* Команда 4 */}
                  <div className="form-group autocomplete-group">
                    <label>
                      Команда 4 <span className="required">*</span>
                    </label>
                    <div className="autocomplete-wrapper">
                      <input
                        type="text"
                        placeholder="Начните вводить название..."
                        value={team4Search}
                        onChange={(e) => {
                          setTeam4Search(e.target.value);
                          setShowTeam4Results(true);
                          if (!e.target.value) setTeam4(null);
                        }}
                        onFocus={() => setShowTeam4Results(true)}
                        className={`input ${team4 ? 'input-selected' : ''}`}
                      />
                      {team4 && (
                        <button
                          type="button"
                          className="clear-btn"
                          onClick={() => clearTeam(4)}
                        >
                          ✕
                        </button>
                      )}
                      {showTeam4Results && team4Results.length > 0 && !team4 && (
                        <div className="autocomplete-results">
                          {team4Results.map((team) => (
                            <div
                              key={team.id}
                              className="result-item"
                              onClick={() => selectTeam(team, 4)}
                            >
                              <span className="team-icon">⚽</span>
                              <span className="team-name">{team.team_name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {team4 && (
                      <div className="selected-badge">
                        ✓ Выбрано: <strong>{team4.team_name}</strong>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Кнопка отправки */}
              <button
                type="submit"
                className={`submit-button ${isLoading ? 'loading' : ''}`}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Создание матча...
                  </>
                ) : (
                  <>
                    <span>Создать матч</span>
                    <span className="arrow">→</span>
                  </>
                )}
              </button>
            </form>
          </div>

        ) :
        (
          <div>
            <CreateGame />
          </div>
        )}
    </div>
  );
};

export default CreateMatch;