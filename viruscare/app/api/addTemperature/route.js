import {NextResponse} from "next/server";
import {getPatients,updatePatients} from "../../../../data/patients";
export async function POST(req){
 const{ id,temperature }=await req.json();
 const updated=getPatients().map(p=>p.id===id?{...p,temperatureRecords:[...p.temperatureRecords,temperature]}:p);
 updatePatients(updated);
 return NextResponse.json({success:true});
}