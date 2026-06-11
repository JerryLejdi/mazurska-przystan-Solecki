import './App.css';

function App() {
    return (
        <div className="app-container">
            <header className="app-header">
                <h1>⚓ Mazurska Przystań</h1>
                <p>Kalkulator Rezerwacji Sprzętu Wodnego</p>
            </header>

            <main className="form-wrapper">
                <form className="booking-form" onSubmit={(e) => e.preventDefault()}>

                    <div className="form-group">
                        <label htmlFor="name">Imię i Nazwisko:</label>
                        <input type="text" id="name" placeholder="np. Jan Kowalski" />
                    </div>

                    <div className="form-group">
                        <label htmlFor="boat">Wybierz sprzęt wodny:</label>
                        <select id="boat">
                            <option value="kajak">Kajak (20 zł/h)</option>
                            <option value="rower">Rower Wodny (35 zł/h)</option>
                            <option value="omega">Jacht Omega (150 zł/h)</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="hours">Czas wynajmu (suwak):</label>
                        <input type="range" id="hours" min="1" max="12" defaultValue="1" />
                    </div>

                    <div className="form-group checkbox-group">
                        <label>
                            <input type="checkbox" /> Kamizelka ratunkowa Premium (+15 zł/h)
                        </label>
                    </div>

                    <div className="form-group radio-section">
                        <label>Metoda płatności:</label>
                        <div className="radio-options">
                            <label>
                                <input type="radio" name="payment" value="karta" defaultChecked /> Karta
                            </label>
                            <label>
                                <input type="radio" name="payment" value="gotowka" /> Gotówka
                            </label>
                        </div>
                    </div>

                    <div className="form-group checkbox-group">
                        <label>
                            <input type="checkbox" /> Akceptuję regulamin wypożyczalni *
                        </label>
                    </div>

                    <button type="submit" className="submit-btn">
                        Rezerwuję
                    </button>

                </form>
            </main>
        </div>
    );
}

export default App;