import { useState } from "react";

const CHOICES = [
  { id: 'rock', label: 'Rock', emoji: '🪨' },
  { id: 'paper', label: 'Paper', emoji: '📄' },
  { id: 'scissors', label: 'Scissors', emoji: '✂️' }
];

function getComputerChoice() {
  const i = Math.floor(Math.random() * CHOICES.length);
  return CHOICES[i];
}

function decideWinner(user, comp) {
  if (user.id === comp.id) return 'draw';
  if (
    (user.id === 'rock' && comp.id === 'scissors') ||
    (user.id === 'paper' && comp.id === 'rock') ||
    (user.id === 'scissors' && comp.id === 'paper')
  ) return 'user';
  return 'comp';
}

export default function App(){
  const [userScore, setUserScore] = useState(0);
  const [compScore, setCompScore] = useState(0);
  const [userPick, setUserPick] = useState(null);
  const [compPick, setCompPick] = useState(null);
  const [result, setResult] = useState('');

  function play(userChoice) {
    const compChoice = getComputerChoice();
    const winner = decideWinner(userChoice, compChoice);
    setUserPick(userChoice);
    setCompPick(compChoice);
    if (winner === 'user') {
      setUserScore(s => s + 1);
      setResult('You win');
    } else if (winner === 'comp') {
      setCompScore(s => s + 1);
      setResult('Computer wins');
    } else {
      setResult("It's a draw");
    }
  }

  function reset() {
    setUserScore(0);
    setCompScore(0);
    setUserPick(null);
    setCompPick(null);
    setResult('');
  }

  const container = {
    fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 16,
    padding: 20
  };

  const board = {
    display: 'flex',
    gap: 12,
    alignItems: 'center'
  };

  const card = {
    border: '1px solid #e6e6e6',
    padding: 12,
    borderRadius: 8,
    minWidth: 140,
    textAlign: 'center',
    background: '#fff'
  };

  const btn = {
    fontSize: 24,
    padding: '8px 14px',
    borderRadius: 8,
    border: '1px solid #ddd',
    background: '#fafafa',
    cursor: 'pointer'
  };

  return (
    <div style={container}>
      <h1 style={{margin:0}}>Rock · Paper · Scissors</h1>

      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        <div style={card}>
          <strong>Score</strong>
          <div style={{display:'flex', gap:8, marginTop:8, justifyContent:'center'}}>
            <div>Player: <strong>{userScore}</strong></div>
            <div>Computer: <strong>{compScore}</strong></div>
          </div>
        </div>

        <div style={card}>
          <strong>Last Round</strong>
          <div style={{marginTop:8}}>{result || '—'}</div>
          <div style={{display:'flex', gap:8, marginTop:8, justifyContent:'center'}}>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:28}}>{compPick ? compPick.emoji : '—'}</div>
              <div style={{fontSize:12, color:'#666'}}>Computer</div>
            </div>
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:28}}>{userPick ? userPick.emoji : '—'}</div>
              <div style={{fontSize:12, color:'#666'}}>You</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{display:'flex', gap:12, alignItems:'center'}}>
        {CHOICES.map(c => (
          <button
            key={c.id}
            onClick={() => play(c)}
            style={btn}
            aria-label={c.label}
          >
            <div style={{fontSize:20}}>{c.emoji}</div>
            <div style={{fontSize:12}}>{c.label}</div>
          </button>
        ))}
      </div>

      <div style={{display:'flex', gap:8}}>
        <button onClick={reset} style={{...btn, padding:'6px 12px'}}>Reset</button>
      </div>

      {/* <div style={{fontSize:12, color:'#888'}}>Minimal design — enjoy!</div> */}
    </div>
  );
}

