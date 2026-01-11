import { useState } from 'react'

function Square( {value, OnSquareClick}) {

  return (
    <button className='square' onClick={OnSquareClick}>
      {value}
    </button>
  );
}

function Board() {

  function handleClick(i) {

    if (squares[i] || calculateWinner(squares)) return;
    

    const nextSquares = squares.slice();

    nextSquares[i] = (xIsNext) ? 'X' : 'O';
    setXIsNext(!xIsNext);
    setSquares(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status = '';
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <div className='status'>{status}</div>
      <div className='board'>
        <Square value={squares[0]} OnSquareClick={()=>handleClick(0)}/>
        <Square value={squares[1]} OnSquareClick={()=>handleClick(1)}/>
        <Square value={squares[2]} OnSquareClick={()=>handleClick(2)}/>
        <Square value={squares[3]} OnSquareClick={()=>handleClick(3)}/>
        <Square value={squares[4]} OnSquareClick={()=>handleClick(4)}/>
        <Square value={squares[5]} OnSquareClick={()=>handleClick(5)}/>
        <Square value={squares[6]} OnSquareClick={()=>handleClick(6)}/>
        <Square value={squares[7]} OnSquareClick={()=>handleClick(7)}/>
        <Square value={squares[8]} OnSquareClick={()=>handleClick(8)}/>
      </div>
    </>
  )
}


export default function Game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)]);
  return (
    <div className='game' >
      <div className='game-board'>
        <Board />
      </div>

      <div className='game-info'>
        <ol>
          {/* TODO */}
        </ol>
      </div>
    </div>
  )
}

function calculateWinner(squares) {
    const lines = [
      [0,1,2],
      [3,4,5],
      [6,7,8],
      [0,3,6],
      [1,4,7],
      [2,5,8],
      [0,4,8],
      [2,4,6],
    ];

    for (let i=0; i<lines.length; i++) {
      const [a,b,c] = lines[i];

      // X X X 0 0 
      if(squares[a] && squares[a] === squares[b] && squares[c]) {
        return squares[a];
      }
    }
    return false;
    
    
}
