import { useState,useEffect } from "react"
import Cards from "./components/Cards"
import GameHeader from "./components/GameHeader"
const number = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8]
function Shuffle<T>(arr: T[]) {
  let currentIndex = arr.length;

  while (currentIndex !== 0) {
    const rand = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [arr[currentIndex], arr[rand]] = [arr[rand], arr[currentIndex]];
  }

  return arr;
}

const App = () => {
  const[newGameTrigger, setNewGameTrigger] = useState(0)
  const[moves , setMoves]=useState(0)
   const [cards, setCard] = useState(()=>(Shuffle(number)));
  const [score , setScore] = useState(0)
  const [elementSelect ,setElementSelect] = useState<number[]>([]);
  const [disable , setDisable] = useState<number[]>([])
  const [matchedCards, setMatchedCards] = useState<number[]>([])
  useEffect(()=>{
    if(elementSelect.length==2){
        setMoves(prev=>prev+1)
        if(cards[elementSelect[0]]===cards[elementSelect[1]]){
            setScore(prev=>prev+1)
            setMatchedCards(prev=>([...prev , elementSelect[0],elementSelect[1]]))
        }
        else{
          setTimeout(() => {
            setDisable(disable.slice(0,-2))
            
          }, 1000);
        }
        setTimeout(() => {
            setElementSelect([]);
            
          }, 1000);
        
    }
},[elementSelect])
  function handleNewGame(){
    setNewGameTrigger(prev=>prev+1);
    setMoves(0);
    setScore(0)
    setDisable([])
    setCard(Shuffle(number))
    setMatchedCards([])
  }
  return (
    <div className="bg-black h-screen w-screen flex flex-col justify-center items-center">
      <GameHeader onNewGame={handleNewGame} header="Memory Card Game"score={score} move={moves} btn="new game" />
      <Cards matchedCards={matchedCards} setMatchedCards={setMatchedCards} disable={disable} setDisable={setDisable} elementSelect={elementSelect} setElementSelect={setElementSelect} trigger={newGameTrigger} cards={cards}></Cards>
    </div>
  )
}

export default App