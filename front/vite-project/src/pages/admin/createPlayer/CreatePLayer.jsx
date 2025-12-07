import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Toastify from 'toastify-js'
import 'toastify-js/src/toastify.css'
import { DataGrid } from '@mui/x-data-grid'
import './CreatePLayer.scss'

const CreatePlayer = () => {
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [age, setAge] = useState("")
    const [teamId, setTeamId] = useState("")

    const [rows, setRows] = useState([])

    const columns = [
        { field: 'id', headerName: 'ID', width: 90 },
        { field: 'first_name', headerName: 'Имя', width: 150 },
        { field: 'last_name', headerName: 'Фамилия', width: 150 },
        { field: 'age', headerName: 'Возраст', width: 120 },
        { field: 'team_id', headerName: 'Команда', width: 120 },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.post('http://localhost:3000/players', {
                first_name: firstName,
                last_name: lastName,
                age,
                team_id: teamId
            });

            console.log('Created: ', response.data);

            // Добавляем нового игрока в таблицу
            setRows([...rows, response.data]);

            // Очищаем форму
            setFirstName("");
            setLastName("");
            setAge("");
            setTeamId("");

            Toastify({
                text: "✅ Игрок успешно создан!",
                duration: 3000,
                gravity: "top",
                position: "right",
                style: {
                    background: "linear-gradient(135deg, #10b981, #059669)",
                    borderRadius: "10px",
                    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)"
                }
            }).showToast();

        } catch (error) {
            console.error('Ошибка создание игрока: ', error)

            Toastify({
                text: "❌ Ошибка при создании игрока",
                duration: 3000,
                gravity: "top",
                position: "right",
                style: {
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    borderRadius: "10px",
                    boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)"
                }
            }).showToast();
        }
    }

    useEffect(() => {
        const fetchPlayers = async () => {
            try {
                const response = await axios.get('http://localhost:3000/players');
                setRows(response.data);
            } catch (error) {
                console.error(error)
                
                Toastify({
                    text: "⚠️ Ошибка загрузки данных",
                    duration: 3000,
                    gravity: "top",
                    position: "right",
                    style: {
                        background: "linear-gradient(135deg, #f59e0b, #d97706)",
                        borderRadius: "10px"
                    }
                }).showToast();
            }
        }

        fetchPlayers()
    }, [])

    return (
        <div className="home-page">
            <div className="home-content">
                {/* Заголовок страницы */}
                <div className="page-header">
                    <h1>Управление игроками</h1>
                    <p>Добавляйте и управляйте игроками вашей команды</p>
                </div>

                {/* Форма создания игрока */}
                <div className="player-form-card">
                    <div className="form-header">
                        <h2>Добавить нового игрока</h2>
                    </div>
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>
                                Имя <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder='Введите имя'
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                Фамилия <span className="required">*</span>
                            </label>
                            <input
                                type="text"
                                placeholder='Введите фамилию'
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                Возраст <span className="required">*</span>
                            </label>
                            <input
                                type="number"
                                placeholder='Возраст'
                                value={age}
                                onChange={(e) => setAge(e.target.value)}
                                required
                                min="1"
                                max="99"
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                ID Команды <span className="required">*</span>
                            </label>
                            <input
                                type="number"
                                placeholder='ID команды'
                                value={teamId}
                                onChange={(e) => setTeamId(e.target.value)}
                                required
                                min="1"
                            />
                        </div>

                        <button type='submit' className="submit-button">
                            Создать игрока
                        </button>
                    </form>
                </div>

                {/* Таблица игроков */}
                <div className="table-card">
                    <div className="table-header">
                        <h2>Список игроков</h2>
                        <div className="total-count">
                            Всего: {rows.length}
                        </div>
                    </div>

                    <div className="table-wrapper">
                        {rows.length > 0 ? (
                            <DataGrid
                                rows={rows}
                                columns={columns}
                                pageSizeOptions={[5, 10, 25]}
                                initialState={{
                                    pagination: { paginationModel: { pageSize: 10 } }
                                }}
                                checkboxSelection
                                disableRowSelectionOnClick
                            />
                        ) : (
                            <div className="empty-state">
                                <div className="empty-icon">📭</div>
                                <h3>Нет игроков</h3>
                                <p>Добавьте первого игрока используя форму выше</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreatePlayer