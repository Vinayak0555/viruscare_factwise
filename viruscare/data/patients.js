let patients=[
 {id:1,name:"John Doe",temperatureRecords:[98.7,98.9,98.8],doctorVisited:true,discharged:false},
 {id:2,name:"Jane Smith",temperatureRecords:[101.2,100.5,99.8],doctorVisited:false,discharged:false},
 {id:3,name:"Mark Wilson",temperatureRecords:[102,101.5,101],doctorVisited:true,discharged:false}
];
export function getPatients(){return patients;}
export function updatePatients(n){patients=n;}