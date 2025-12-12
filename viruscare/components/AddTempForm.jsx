"use client";
import {useState} from "react";

export default function AddTempForm({patients}){
 const[id,setId]=useState("");const[temp,setTemp]=useState("");
 const submit=async()=>{
  await fetch("/api/addTemperature",{method:"POST",body:JSON.stringify({id:Number(id),temperature:Number(temp)})});
  alert("Saved");
 };
 return(<div>
 <h2>Add Temperature</h2>
 <select value={id} onChange={e=>setId(e.target.value)}>
 <option value="">Select Patient</option>
 {patients.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
 </select>
 <input type="number" value={temp} onChange={e=>setTemp(e.target.value)}/>
 <button onClick={submit}>Save</button>
 </div>);
}