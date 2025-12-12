"use client";
export default function AdminDischargeCard({patients}){
 const eligible=t=>t.slice(-3).length===3 && t.slice(-3).every(v=>v<99);
 const discharge=async(id)=>{
  await fetch("/api/discharge",{method:"POST",body:JSON.stringify({id})});
  alert("Discharged");
 };
 return(<div>
 <h2>Discharge Panel</h2>
 {patients.map(p=><div key={p.id}>
 {p.name} —
 {p.discharged?"Discharged ✔":eligible(p.temperatureRecords)?
 <button onClick={()=>discharge(p.id)}>Approve</button>:"Not Eligible"}
 </div>)}
 </div>);
}