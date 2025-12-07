import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';
import './CreateEvent.scss';

function CreateEvent() {
  const { gameId } = useParams();
  const navigate = useNavigate();

  const [score, setScore] = useState({
    team_1: 0,
    team_2: 0,
  })

  const handleChangeScore = (team, oper) => {
    setScore(prev => {
      const value = prev[team];

      // oper === 'inc' → увеличить
      // oper === 'dec' → уменьшить (но не меньше 0)
      const newValue = oper === 'inc'
        ? value + 1
        : Math.max(0, value - 1);

      return {
        ...prev,
        [team]: newValue
      };
    });
  };


  const [teams, setTeams] = useState(null);
  const [players, setPlayers] = useState({ team1: null, team2: null });
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEventIndex, setEditingEventIndex] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypes = [
    { value: 'goal', label: 'Гол', icon: '⚽' },
    { value: 'assist', label: 'Ассист', icon: '🎯' },
    { value: 'save', label: 'Сейв', icon: '🧤' },
    { value: 'tackle', label: 'Отбор', icon: '🛡️' }
  ];

  useEffect(() => {
    const getTeams = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/games/getTeams/${gameId}`);
        setTeams(response.data);
        console.log("Команды игры:", response.data);
      } catch (error) {
        console.error('Ошибка получения команд:', error);
      }
    };
    getTeams();
  }, [gameId]);

  useEffect(() => {
    const getPlayers = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/events/getPlayers/${gameId}`);
        setPlayers(response.data);
        console.log('Игроки получены:', response.data);
      } catch (error) {
        console.error('Ошибка получения игроков:', error);
      }
    };
    getPlayers();
  }, [gameId]);

  const handlePlayerSelect = (playerId) => {
    setSelectedPlayer(playerId);
    setSelectedEvent('');
    setEditingEventIndex(null);
    setShowModal(true);
  };

  const getPlayerInfo = (playerId) => {
    const allPlayers = [
      ...(players.team1?.players || []),
      ...(players.team2?.players || [])
    ];
    return allPlayers.find(p => p.id === playerId);
  };

  const getTeamName = (playerId) => {
    const isTeam1Player = players.team1?.players.some(p => p.id === playerId);
    return isTeam1Player ? players.team1.name : players.team2.name;
  };

  const handleAddEvent = () => {
    if (!selectedPlayer || !selectedEvent) {
      Toastify({
        text: "⚠️ Выберите игрока и событие",
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #f59e0b, #d97706)",
          borderRadius: "10px"
        }
      }).showToast();
      return;
    }

    const playerInfo = getPlayerInfo(selectedPlayer);
    const eventType = eventTypes.find(e => e.value === selectedEvent);

    if (editingEventIndex !== null) {
      // Редактирование существующего события
      const updatedEvents = [...events];
      updatedEvents[editingEventIndex] = {
        player_id: selectedPlayer,
        player_name: playerInfo.first_name,
        team_name: getTeamName(selectedPlayer),
        event_type: selectedEvent,
        event_label: eventType.label,
        event_icon: eventType.icon,
        timestamp: new Date().toISOString()
      };
      setEvents(updatedEvents);

      Toastify({
        text: "✏️ Событие изменено",
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #3b82f6, #2563eb)",
          borderRadius: "10px"
        }
      }).showToast();
    } else {
      // Добавление нового события
      const newEvent = {
        player_id: selectedPlayer,
        player_name: playerInfo.first_name,
        team_name: getTeamName(selectedPlayer),
        event_type: selectedEvent,
        event_label: eventType.label,
        event_icon: eventType.icon,
        timestamp: new Date().toISOString()
      };

      setEvents([...events, newEvent]);

      Toastify({
        text: `${eventType.icon} Событие добавлено`,
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #10b981, #059669)",
          borderRadius: "10px"
        }
      }).showToast();
    }

    setSelectedPlayer(null);
    setSelectedEvent('');
    setEditingEventIndex(null);
    setShowModal(false);
  };

  const handleEditEvent = (index) => {
    const event = events[index];
    setSelectedPlayer(event.player_id);
    setSelectedEvent(event.event_type);
    setEditingEventIndex(index);
    setShowModal(true);
  };

  const handleDeleteEvent = (index) => {
    setEvents(events.filter((_, i) => i !== index));

    Toastify({
      text: "🗑️ Событие удалено",
      duration: 2000,
      gravity: "top",
      position: "right",
      style: {
        background: "linear-gradient(135deg, #ef4444, #dc2626)",
        borderRadius: "10px"
      }
    }).showToast();
  };

  const handleSubmitAllEvents = async () => {
    if (events.length === 0) {
      Toastify({
        text: "⚠️ Добавьте хотя бы одно событие",
        duration: 2000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #f59e0b, #d97706)",
          borderRadius: "10px"
        }
      }).showToast();
      return;
    }

    setIsSubmitting(true);

    try {
      // Отправляем все события на сервер
      const eventsToSubmit = events.map(event => ({
        game_id: gameId,
        player_id: event.player_id,
        event_type: event.event_type
      }));

      const responseEvents = await axios.post('http://localhost:3000/events/createEvents', {
        events: eventsToSubmit,
        players: [...players.team1.players, ...players.team2.players]
      });

      const winner_team_id =
        score.team_1 > score.team_2 ? teams.team_1_id :
          score.team_2 > score.team_1 ? teams.team_2_id :
            null; // ничья


      console.log(winner_team_id, score.team_1, score.team_2);

      const responseScores = await axios.put(`http://localhost:3000/games/addTeamsScoreInGame/${gameId}`, {
        team_1_score: score.team_1,
        team_2_score: score.team_2,
        winner_team_id: winner_team_id
      });

      

      if (responseScores.data) {
        console.log(responseScores.data, "Ответ от счета");
      }else {
        console.log("Данные счета не приходят")

      }



      Toastify({
        text: `🎉 ${events.length} событий успешно сохранено!`,
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #10b981, #059669)",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)"
        }
      }).showToast();

      // Очищаем локальные события
      setEvents([]);

      // Перенаправляем в другую страницу
      navigate(-1)

    } catch (error) {
      console.error('Ошибка сохранения событий:', error);

      Toastify({
        text: "❌ Ошибка при сохранении событий",
        duration: 3000,
        gravity: "top",
        position: "right",
        style: {
          background: "linear-gradient(135deg, #ef4444, #dc2626)",
          borderRadius: "10px"
        }
      }).showToast();
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!teams || !players.team1) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Загрузка данных игры...</p>
      </div>
    );
  }

  return (
    <div className="create-event">
      {/* Заголовок */}
      <div className="match-header">
        <h1>
          {teams.team_1_name} <span className="score" style={{ color: "black" }}>{score.team_1}</span> <span className="vs">vs</span> <span className="score" >{score.team_2}</span> {teams.team_2_name}
        </h1>
        <p className="game-info">Игра #{gameId}</p>

        <div className="btns">
          <button onClick={() => { handleChangeScore('team_1', 'inc') }}>+ 1</button>
          <button onClick={() => { handleChangeScore('team_1', 'dec') }}>- 1</button>

          <span>-------------</span>

          <button onClick={() => { handleChangeScore('team_2', 'inc') }}>+ 1</button>
          <button onClick={() => { handleChangeScore('team_2', 'dec') }}>- 1</button>

        </div>
      </div>




      {/* Команды */}
      <div className="teams-container">
        {/* Команда 1 */}
        <div className="team-section">
          <h2>{players.team1.name}</h2>
          <div className="players-list">
            {players.team1.players.map(player => (
              <div
                key={player.id}
                className={`player-card ${selectedPlayer === player.id ? 'selected' : ''}`}
                onClick={() => handlePlayerSelect(player.id)}
              >
                <div className="player-avatar">{player.first_name[0]}</div>
                <span className="player-name">{player.first_name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Команда 2 */}
        <div className="team-section">
          <h2>{players.team2.name}</h2>
          <div className="players-list">
            {players.team2.players.map(player => (
              <div
                key={player.id}
                className={`player-card ${selectedPlayer === player.id ? 'selected' : ''}`}
                onClick={() => handlePlayerSelect(player.id)}
              >
                <div className="player-avatar">{player.first_name[0]}</div>
                <span className="player-name">{player.first_name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>



      {/* Модальное окно выбора события */}
      {showModal && (
        <div className="event-modal" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editingEventIndex !== null ? 'Изменить событие' : 'Выберите событие'}</h3>
            <div className="events-grid">
              {eventTypes.map(event => (
                <div
                  key={event.value}
                  className={`event-option ${selectedEvent === event.value ? 'selected' : ''}`}
                  onClick={() => setSelectedEvent(event.value)}
                >
                  <div className="event-icon">{event.icon}</div>
                  <div className="event-label">{event.label}</div>
                </div>
              ))}
            </div>
            <div className="modal-buttons">
              <button className="cancel-btn" onClick={() => {
                setShowModal(false);
                setEditingEventIndex(null);
              }}>
                Отмена
              </button>
              <button
                className="submit-btn"
                onClick={handleAddEvent}
                disabled={!selectedEvent}
              >
                {editingEventIndex !== null ? 'Сохранить' : 'Добавить'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* История событий */}
      {events.length > 0 && (
        <div className="events-history">
          <div className="events-header">
            <h3>Добавленные события ({events.length})</h3>
            <button
              className="finish-btn"
              onClick={handleSubmitAllEvents}
              disabled={isSubmitting}
            >
              {isSubmitting ? '⏳ Сохранение...' : '✅ Завершить и сохранить все'}
            </button>
          </div>

          <div className="events-list">
            {events.map((event, index) => (
              <div key={index} className="event-item">
                <div className="event-icon-large">{event.event_icon}</div>
                <div className="event-details">
                  <div className="event-type">{event.event_label}</div>
                  <div className="event-player">
                    {event.player_name} <span className="team-badge">({event.team_name})</span>
                  </div>
                </div>
                <div className="event-actions">
                  <button
                    className="edit-btn"
                    onClick={() => handleEditEvent(index)}
                    title="Редактировать"
                  >
                    ✏️
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDeleteEvent(index)}
                    title="Удалить"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {events.length === 0 && (
        <div className="empty-events">
          <div className="empty-icon">📋</div>
          <p>Пока нет добавленных событий</p>
          <span>Выберите игрока и добавьте первое событие</span>
        </div>
      )}
    </div>
  );
}

export default CreateEvent;