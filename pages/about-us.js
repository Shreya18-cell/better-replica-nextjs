export default function About(){
  return (
    <div className="container">
      <h1>About Better — Replica</h1>
      <p>This page replicates layout and content structure: mission, team highlights, and timeline sections.</p>

      <div style={{display:'flex', gap:12, marginTop:18}}>
        <div style={{flex:1, background:'#fff', padding:16, borderRadius:8}}>Our mission</div>
        <div style={{flex:1, background:'#fff', padding:16, borderRadius:8}}>Leadership</div>
        <div style={{flex:1, background:'#fff', padding:16, borderRadius:8}}>Careers</div>
      </div>
    </div>
  )
}
