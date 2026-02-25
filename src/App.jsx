import { useEffect, useState } from 'react';
import { allCurrenciesTags } from './allCurrencies';
import './App.css';

function App() {
  const key = import.meta.env.VITE_API_KEY;

  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('EUR');
  
  const [amount, setAmount] = useState(0); 
  const [result, setResult] = useState(0); 

  const [rates, setRates] = useState({});
  const [isError, setIsError] = useState(false);


  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsError(false);
        const url = `https://v6.exchangerate-api.com/v6/${key}/latest/${baseCurrency}`;
        const response = await fetch(url);

        if (!response.ok) throw new Error('Network response was not ok');

        const data = await response.json();
        setRates(data.conversion_rates);
      } catch (error) {
        setIsError(true);
        console.error("Ошибка при загрузке курсов:", error);
      }
    };

    fetchData();
  }, [baseCurrency, key]);

  const convertCurrency = (e) => {
    e.preventDefault(); 
    
    if (rates[targetCurrency]) {
      const rate = rates[targetCurrency];
      setResult((amount * rate).toFixed(2)); 
    }
  };

  const swapCurrencies = (e) => {
    e.preventDefault();
    setBaseCurrency(targetCurrency);
    setTargetCurrency(baseCurrency);
  };

  return (
    <div className="container">
      <form className="converter" onSubmit={convertCurrency}>
        <div className="input-group">
          <input 
            type="number" 
            className="amount" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
          />
          
          <select 
            className="amount-currency-select" 
            value={baseCurrency} 
            onChange={(e) => setBaseCurrency(e.target.value)}
          >
            {allCurrenciesTags.map(curr => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>

        <button className="reverse" onClick={swapCurrencies}>
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
            <path fill="none" stroke="#4547ac" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20V8m0 12l-3.5-3.5M17 20l3.5-3.5M7 17V4m0 0L3.5 7.5M7 4l3.5 3.5" />
          </svg>
        </button>

        <div className="input-group">
          <input 
            type="text" 
            className="converted" 
            value={isError ? "Error" : result} 
            readOnly 
          />
          
          <select 
            className="converted-currency-select" 
            value={targetCurrency} 
            onChange={(e) => setTargetCurrency(e.target.value)}
          >
            {allCurrenciesTags.map(curr => (
              <option key={curr} value={curr}>{curr}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="submit">Convert</button>
      </form>
    </div>
  );
}

export default App;