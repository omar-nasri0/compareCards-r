
type Props = {
    cards:number[]
    trigger :number
    setElementSelect: React.Dispatch<React.SetStateAction<number[]>>;
    setDisable: React.Dispatch<React.SetStateAction<number[]>>;
    setMatchedCards: React.Dispatch<React.SetStateAction<number[]>>;
    elementSelect:number[]
    disable:number[],
    matchedCards:number[]
    
}

const Cards = (props: Props) => {

  function handleClick( index:number):void {
    if(props.elementSelect.length<2&&!props.disable.includes(index)){
        props.setElementSelect(prev=>([...prev,index]))
        props.setDisable(prev=>([...prev,index]))
        
    }
}

  
  return (
    <div className='flex flex-wrap gap-1 w-93.75 justify-between '>
        {props.cards.map((card , index)=>(
            <div onClick={()=>handleClick( index)} key={index} className={`text-white rounded-2xl hover:bg-[#1d253d] w-21.25 h-21.25 mt-2 flex justify-center items-center bg-[#111729]
             ${props.disable.includes(index)?'cursor-not-allowed opacity-50':' cursor-pointer'} ${props.matchedCards.includes(index)?'bg-green-500 hover:bg-green-500':''} ${props.elementSelect.includes(index)?'bg-[#c89e2b] hover:bg-[#c89e2b]':''}`
             }>
              {props.matchedCards.includes(index)||props.elementSelect.includes(index)?card:'?'}</div>
        ))}
        </div>
  )
}
export default Cards