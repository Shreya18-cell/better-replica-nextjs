import Link from 'next/link'

export default function Start(){
  return (
    <div className="container">
      <h1>Get started</h1>
      <p>A short form to capture name, email, phone and next steps.</p>

      <form style={{marginTop:12, display:'grid', gap:10, maxWidth:520}}>
        <input placeholder="Full name" />
        <input placeholder="Email" />
        <input placeholder="Phone" />
        <div style={{display:'flex', gap:8}}>
          <button type="button" style={{padding:'10px 14px', background:'#0b5cff', color:'#fff', border:'none', borderRadius:6}}>Continue</button>
          <Link href="/mortgage-calculator"><a style={{padding:'10px 14px', border:'1px solid #d1d5db', borderRadius:6}}>Estimate</a></Link>
        </div>
      </form>
    </div>
  )
}
