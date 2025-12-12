import {NextResponse} from "next/server";
import {getPatients} from "../../../../data/patients";
export function GET(){return NextResponse.json(getPatients());}