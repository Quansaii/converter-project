import { use, useEffect, useState } from 'react'
import { allCurrenciesTags } from './allCurrencies';
import './App.css'

function App() {

  const key = import.meta.env.VITE_API_KEY;

  const [currencyData, setCurrencyData] = useState(null);
  const [request, setRequest] = useState(null);
  const [answer, setAnswer] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(()=>{
    const convertCurrency = async ()=> {
      try {
        setIsError(false);
        const url = `https://v6.exchangerate-api.com/v6/${key}/latest/${request.currency}`;
        const response = await fetch(url);
        const data = await response.json();

        data.convertion_rates

      } catch (error) {
        setIsError(true)
      }
    }
  },[request])

  return (
    <>
      <div className="container">
        <form action="" className='converter'>
          <div className="input-group">
            <input type="number" className="amout" />
            <select className="currency-select">
                {allCurrenciesTags.map(curr => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
          </div>
            <button className="reverse">
              <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24">
                <path fill="none" stroke="#4547ac" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20V8m0 12l-3.5-3.5M17 20l3.5-3.5M7 17V4m0 0L3.5 7.5M7 4l3.5 3.5" />
              </svg>
            </button>
            <div className="input-group">
              <input type="number" className='converted'/>
                <select className="currency-select">
                {allCurrenciesTags.map(curr => (
                <option key={curr} value={curr}>{curr}</option>
              ))}
            </select>
            </div>
            <button className="submit">Convert</button>
        </form>
      </div>
    </>
  )
}

export default App
