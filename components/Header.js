import Link from 'next/link'

export default function Header(){
  return (
    <header className="site-header">
      <div className="inner container">
        <Link href="/"><a className="brand">Better<span style={{color:'#111827'}}>.</span></a></Link>
        <nav>
          <Link href="/about-us"><a>About</a></Link>
          <Link href="/mortgage-calculator"><a>Mortgage Calculator</a></Link>
          <Link href="/start"><a>Start</a></Link>
        </nav>
      </div>
    </header>
  )
}
