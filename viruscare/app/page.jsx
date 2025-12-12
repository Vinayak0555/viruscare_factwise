import PatientCard from "../components/PatientCard";
import AddTempForm from "../components/AddTempForm";
import DoctorVisitCard from "../components/DoctorVisitCard";
import AdminDischargeCard from "../components/AdminDischargeCard";

export default async function Home(){
  const res=await fetch("/api/patients",{cache:"no-store"});
  const patients=await res.json();
  return(
    <div style={{padding:20}}>
      <h1>Virus Care Dashboard</h1>
      <AddTempForm patients={patients}/>
      <DoctorVisitCard patients={patients}/>
      <AdminDischargeCard patients={patients}/>
      <h2>All Patients</h2>
      {patients.map(p=><PatientCard key={p.id} p={p}/>)}
    </div>
  );
}
