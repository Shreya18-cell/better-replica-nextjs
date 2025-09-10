import Link from 'next/link'

export default function Home(){
  return (
    <div>
      <header className="hero container">
        <div className="left">
          <h1 style={{fontSize:36, margin:0}}>A better way to buy a home</h1>
          <p style={{color:'#6b7280'}}>A clean, fast mortgage experience with helpful guidance along the way.</p>
          <div style={{marginTop:18}}>
            <Link href="/start"><a style={{padding:'10px 16px', background:'#0b5cff', color:'#fff', borderRadius:6, textDecoration:'none'}}>Get started</a></Link>
            <Link href="/mortgage-calculator"><a style={{padding:'10px 16px', marginLeft:10, textDecoration:'none'}}>Calculator</a></Link>
          </div>
        </div>
        <div className="right">Hero image placeholder</div>
      </header>

      <div className="container">
        <h3>Why customers choose us</h3>
        <div className="card-row">
          <div className="card">Lower rates</div>
          <div className="card">Fast decisions</div>
          <div className="card">Transparent process</div>
        </div>
      </div>
    </div>
  )
}
