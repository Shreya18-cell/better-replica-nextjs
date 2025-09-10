import { useState, useEffect } from 'react'

function currency(n){
  if(!isFinite(n)) return '0.00'
  return Number(n).toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2})
}

export default function MortgageCalculator({initialTaxes=0, initialZip=''}){
  const [price, setPrice] = useState(300000)
  const [down, setDown] = useState(60000)
  const [rate, setRate] = useState(6.5)
  const [term, setTerm] = useState(30)
  const [taxes, setTaxes] = useState(initialTaxes || 0)
  const [zip, setZip] = useState(initialZip || '')
  const [monthly, setMonthly] = useState(0)

  useEffect(()=>{
    const principal = Number(price) - Number(down)
    const monthlyRate = (Number(rate)/100)/12
    const n = Number(term)*12
    let m = 0
    if(monthlyRate === 0) m = principal / n
    else m = (principal * monthlyRate) / (1 - Math.pow(1+monthlyRate, -n))
    const taxMonthly = (Number(taxes) || 0)/12
    setMonthly(m + taxMonthly)
  }, [price, down, rate, term, taxes])

  return (
    <div className="calc">
      <div className="form-grid">
        <div>
          <label>Home price</label>
          <input type="number" value={price} onChange={(e)=>setPrice(e.target.value)} />
        </div>
        <div>
          <label>Down payment</label>
          <input type="number" value={down} onChange={(e)=>setDown(e.target.value)} />
        </div>

        <div>
          <label>Interest rate (annual %)</label>
          <input type="number" step="0.01" value={rate} onChange={(e)=>setRate(e.target.value)} />
        </div>
        <div>
          <label>Term (years)</label>
          <select value={term} onChange={(e)=>setTerm(e.target.value)}>
            <option value={15}>15</option>
            <option value={20}>20</option>
            <option value={30}>30</option>
          </select>
        </div>

        <div>
          <label>Property taxes (annual)</label>
          <input type="number" value={taxes} onChange={(e)=>setTaxes(e.target.value)} />
        </div>
        <div>
          <label>ZIP code</label>
          <input type="text" value={zip} onChange={(e)=>setZip(e.target.value)} />
        </div>
      </div>

      <div className="result">
        <div style={{fontSize:13, color:'#6b7280'}}>Estimated monthly cost</div>
        <div style={{fontSize:22, fontWeight:700}}>${currency(monthly)}</div>
        <div style={{fontSize:12, color:'#6b7280'}}>(includes principal, interest & property taxes)</div>
      </div>
    </div>
  )
}
