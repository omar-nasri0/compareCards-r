
type Props = {
    header:string,
    score:number,
    move:number,
    btn:string,
    onNewGame:()=>void
}

const GameHeader = (props: Props) => {
  return (
    <div className="flex flex-wrap flex-col bg-[#111729] w-93.75 h-max mt-10 rounded-xl items-center pb-4 pt-4 gap-4 text-white">
        <h1 className="text-2xl font-mono">{props.header}</h1>
        <div className="info flex gap-6">
            <div className="score flex flex-col items-center">
                <p className="">SCORE:</p>
                <p className="text-[#5044E5] font-bold">{props.score}</p>
            </div>
            <div className="move flex flex-col items-center">
                <p>MOVES:</p>
                <p className="text-[#5044E5] font-bold">{props.move}</p>
            </div>
        </div>
        <button onClick={props.onNewGame} className="bg-[#5044E5] text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-[#7168e6] ">{props.btn}</button>
    </div>
  )
}
export default GameHeader