"use client";
export default function DoctorVisitCard({patients}){
 const visit=async(id)=>{
  await fetch("/api/visit",{method:"POST",body:JSON.stringify({id})});
  alert("Visit marked");
 };
 return(<div>
 <h2>Doctor Visit</h2>
 {patients.map(p=><div key={p.id}>{p.name}
 <button onClick={()=>visit(p.id)}>{p.doctorVisited?"Visited ✔":"Mark Visit"}</button>
 </div>)}
 </div>);
}