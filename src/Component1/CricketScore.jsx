import React, { useEffect, useState } from 'react'

function CricketScore() {
    const[runs,setRuns] = useState(0);
    const[overs,setOvers] = useState(0);
    const[wickets,setWickets] = useState(0);
    const[matchStatus, setMatchStatus] = useState("Live");
    useEffect(()=>{
        const intervalid = setInterval(()=>{
            setRuns((prevRun)=>prevRun + Math.floor(Math.random()*7))
            if(Math.random() > 0.8){
                setWickets((preWicket)=>preWicket+1)
            }
            setOvers((preOvers)=>+(preOvers+0.5).toFixed(1))
        },1000)
        const timeOut = setTimeout(()=>{
            clearInterval(intervalid);
            setMatchStatus("Match Completed");
        },10000)
        return()=>{
            clearInterval(intervalid);
            clearTimeout(timeOut);
        }
    },[])
  return (
    <div>
        <h1>🏏Cricket Score Update</h1>
        <h2>Status: {matchStatus}</h2>
        <div>
            <h3>India VS Australia</h3>
            <p><strong>Runs:</strong>{runs}</p>
            <p><strong>Wickets:</strong>{wickets}</p>
            <p><strong>Overs:</strong>{overs}</p>
            
        </div>
    </div>
  )
}

export default CricketScore