import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


//Board controls the game
//Holds the state of the boxes either X or O
//Holds the turn state ie who is playing next
export default function Board(){
  const [squares, setSquares] = useState(Array(9).fill(null)); //Creates board
  const [xIsNext, setXIsNext] = useState(true); //State for deciding who is playing next
  const winner = calculateWinner(squares); //Calls function to see if winner has been decided
  let status; 

  //Status of the game, either who is placing next or declaring the winner
  if(winner){
    status= "Winner: " +winner;
  } else {
    status= "Next player: " +(xIsNext ? "X" : "O");
  }

  //If the square already has been placed in or if there is a winner
  //Early return makes it so that game cannot be continued
  function handleClick(i){
    if (squares[i] || calculateWinner(squares)){
      return;
    }

    
    const nextSquares = squares.slice();

    //Game logic 
    //checks if the square is already placed in again
    if (squares[i]){
      return;
    }
    //Bools to see which players turn it is xIsNext=true = place "X"
    if (xIsNext){
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    setSquares(nextSquares);//Updates boardstate
    setXIsNext(!xIsNext);//Changes turn
  }

  return (
  <>
   <div className="status">{status}</div>
   <div className="board row">    
      <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
      <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
      <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
   </div>
   <div className="board row">    
      <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
      <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
      <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
   </div>
   <div className="board row">    
      <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
      <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
      <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
   </div>
   <Reset setSquares={setSquares} setXIsNext={setXIsNext}/>
  </>
  )

  function Square({value, onSquareClick}) {
  return( <button className="square" onClick={onSquareClick}>
    {value}
    </button>
  )
}

//Calculates if game is won
function calculateWinner(squares) {
  //All winning combinations in the 0-8 array
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];


    for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;

}

//Reset button
//sets x to next
//resets the board
function Reset({setSquares,setXIsNext}){

  function handleClick(){
  setXIsNext(true);
  setSquares(Array(9).fill(null));
  }
  return(<button className="reset" onClick={handleClick}>Reset</button>);

}

}
