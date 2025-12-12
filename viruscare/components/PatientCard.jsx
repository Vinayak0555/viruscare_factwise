export default function PatientCard({p}){
 return(<div style={{padding:12,border:"1px solid #ddd",marginBottom:10}}>
 <h3>{p.name}</h3>
 <p>Temperatures: {p.temperatureRecords.join(", ")}</p>
 <p>Doctor Visit: {p.doctorVisited?"✔":"❌"}</p>
 <p>Discharged: {p.discharged?"✔":"❌"}</p>
 </div>);
}