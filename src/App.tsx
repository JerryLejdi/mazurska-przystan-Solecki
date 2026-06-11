import { useState } from 'react';
import './App.css';

function App() {
    const [name, setName] = useState('');
    const [boat, setBoat] = useState('kajak');
    const [hours, setHours] = useState(1);
    const [extras, setExtras] = useState(false);
    const [payment, setPayment] = useState('karta');
    const [terms, setTerms] = useState(false);
    const [success, setSuccess] = useState(false);

    const PRICING: Record<string, number> = {
        kajak: 20,
        rower: 35,
        omega: 150
    };

    const basePrice = PRICING[boat] * hours;
    const extrasPrice = extras ? 15 * hours : 0;
    const totalPrice = basePrice + extrasPrice;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim().length < 3 || !terms) {
            return;
        }
        setSuccess(true);
    };

    const isFormInvalid = name.trim().length < 3 || !terms;

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>⚓ Mazurska Przystań</h1>
                <p>Kalkulator Rezerwacji Sprzętu Wodnego</p>
            </header>

            <main className="form-wrapper">
                {success ? (
                    <div className="success-card">
                        <h2>🎉 Rezerwacja przyjęta!</h2>
                        <p>Dziękujemy, <strong>{name}</strong>.</p>
                        <p>Twój sprzęt: <strong>{boat.toUpperCase()}</strong> ({hours}h)</p>
                        <p>Do zapłaty przy odbiorze: <strong>{totalPrice} PLN</strong> ({payment})</p>
                        <button
                            onClick={() => { setSuccess(false); setName(''); setTerms(false); }}
                            className="submit-btn"
                        >
                            Nowa rezerwacja
                        </button>
                    </div>
                ) : (
                    <form className="booking-form" onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label htmlFor="name">Imię i Nazwisko:</label>
                            <input
                                type="text"
                                id="name"
                                placeholder="np. Jan Kowalski"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                            />
                            {name.trim().length > 0 && name.trim().length < 3 && (
                                <span className="error-text">Imię i nazwisko musi mieć min. 3 znaki.</span>
                            )}
                        </div>

                        <div className="form-group">
                            <label htmlFor="boat">Wybierz sprzęt wodny:</label>
                            <select
                                id="boat"
                                value={boat}
                                onChange={(e) => setBoat(e.target.value)}
                            >
                                <option value="kajak">Kajak (20 zł/h)</option>
                                <option value="rower">Rower Wodny (35 zł/h)</option>
                                <option value="omega">Jacht Omega (150 zł/h)</option>
                            </select>
                        </div>

                        {boat === 'omega' && (
                            <div className="warning-box">
                                ⚠️ <strong>Uwaga Żeglarzu!</strong> Wynajem jachtu klasy Omega wymaga okazania patentu przy odbiorze!
                            </div>
                        )}

                        <div className="form-group">
                            <label htmlFor="hours">Czas wynajmu: <strong>{hours} godz.</strong></label>
                            <input
                                type="range"
                                id="hours"
                                min="1"
                                max="12"
                                value={hours}
                                onChange={(e) => setHours(Number(e.target.value))}
                            />
                        </div>

                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={extras}
                                    onChange={(e) => setExtras(e.target.checked)}
                                />
                                Kamizelka ratunkowa Premium (+15 zł/h)
                            </label>
                        </div>

                        <div className="form-group radio-section">
                            <label>Metoda płatności:</label>
                            <div className="radio-options">
                                <label>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="karta"
                                        checked={payment === 'karta'}
                                        onChange={(e) => setPayment(e.target.value)}
                                    /> Karta
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="payment"
                                        value="gotowka"
                                        checked={payment === 'gotowka'}
                                        onChange={(e) => setPayment(e.target.value)}
                                    /> Gotówka
                                </label>
                            </div>
                        </div>

                        <div className="price-summary">
                            <h3>Podsumowanie kosztów:</h3>
                            <p>Cena za sprzęt: {basePrice} PLN</p>
                            <p>Cena za dodatki: {extrasPrice} PLN</p>
                            <div className="total-badge">Razem: {totalPrice} PLN</div>
                        </div>

                        <div className="form-group checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={terms}
                                    onChange={(e) => setTerms(e.target.checked)}
                                />
                                Akceptuję regulamin wypożyczalni *
                            </label>
                        </div>

                        <button type="submit" className="submit-btn" disabled={isFormInvalid}>
                            Rezerwuję
                        </button>

                    </form>
                )}
            </main>
        </div>
    );
}

export default App;