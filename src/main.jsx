import React,{useState,useEffect} from "react";
import ReactDOM from "react-dom/client";

function Passward_generator(){
  const [passward,setpassward]=useState("");
  const [length,setlength]=useState("10");
  const [numcheck,setnumcheck]=useState(false);
  const [symcheck,setsymckeck]=useState(false);


  function Passward(){
    let str="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(numcheck){
      str+="0123456789";
  }
    if(symcheck){
      str+="!@#$%^&*()_+\<>"
    }
    let pass="";
    for(let i=0;i<length;i++){
    pass+=str[Math.floor(Math.random()*str.length)]

    }
    setpassward(pass);
  }

useEffect(()=>{
  Passward();
},[length,numcheck,symcheck])
  return(
    <>
    <h1>Passward is :{passward}</h1> 
    <div>
    <input type="range" min={5} max={50} value={length} onChange={(event)=>setlength(event.target.value)}/>
    <label>length is :{length}</label>

    <input type="checkbox" checked={numcheck} onChange={(event)=>setnumcheck(event.target.checked)}></input>
    <label>number</label>

    <input type="checkbox" checked={symcheck} onChange={(event)=>setsymckeck(event.target.checked)}></input>
    <label>symbol</label>
    </div>
    </>
  )
}

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<Passward_generator/>)