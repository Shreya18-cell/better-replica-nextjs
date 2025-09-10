import MortgageCalculator from '../components/MortgageCalculator'
import { useRouter } from 'next/router'

export default function CalculatorPage(){
  const router = useRouter()
  const taxes = typeof router.query.taxes !== 'undefined' ? Number(router.query.taxes) : undefined
  const zip = typeof router.query.zip !== 'undefined' ? String(router.query.zip) : ''

  return (
    <div className="container">
      <h1>Mortgage Calculator</h1>
      <MortgageCalculator initialTaxes={taxes} initialZip={zip} />
    </div>
  )
}
