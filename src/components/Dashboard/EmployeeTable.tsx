import { useEffect, useState } from "react";
import { getEmployees, saveEmployees } from "../../utils/storage";
import EmployeeFilters from "../Filters/EmployeeFilters";
import {
  Table,TableBody,TableCell,TableHead,TableRow,
  IconButton,Switch,Button,Typography
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PrintIcon from "@mui/icons-material/Print";

export default function EmployeeTable({ onEdit, onToggleStatus }:any){
  const [employees,setEmployees]=useState<any[]>([]);
  const [search,setSearch]=useState("");
  const [gender,setGender]=useState("");
  const [status,setStatus]=useState("");

  useEffect(()=>setEmployees(getEmployees()),[]);

  const toggle=(id:string)=>{
    const updated=employees.map(e=>e.id===id?{...e,active:!e.active}:e);
    setEmployees(updated); saveEmployees(updated);
  };

  const remove=(id:string)=>{
    if(!window.confirm("Delete employee?")) return;
    const updated=employees.filter(e=>e.id!==id);
    setEmployees(updated); saveEmployees(updated);
  };

  const filtered=employees.filter(e=>
    e.name.toLowerCase().includes(search.toLowerCase()) &&
    (gender?e.gender===gender:true) &&
    (status? e.active===(status==="active"):true)
  );

  if(!filtered.length)
    return <Typography sx={{mt:3}}>No employees found</Typography>;

  return (
    <>
      <EmployeeFilters {...{search,setSearch,gender,setGender,status,setStatus}} />
      <Button sx={{ ml:2 }} startIcon={<PrintIcon/>} onClick={()=>window.print()}>Print</Button>

      <Table sx={{ mt:3 }}>
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Image</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Gender</TableCell>
            <TableCell>DOB</TableCell>
            <TableCell>State</TableCell>
            <TableCell>Active</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {filtered.map(emp=>(
            <TableRow key={emp.id}>
              <TableCell>{emp.id.slice(0,6)}</TableCell>
              <TableCell><img src={emp.image} width={40} alt={emp.name}/></TableCell>
              <TableCell>{emp.name}</TableCell>
              <TableCell>{emp.gender}</TableCell>
              <TableCell>{emp.dob}</TableCell>
              <TableCell>{emp.state}</TableCell>
              <TableCell>
                <Switch checked={emp.active} onChange={()=>toggle(emp.id)} />
              </TableCell>
              <TableCell>
                <IconButton onClick={()=>onEdit(emp)}><EditIcon/></IconButton>
                <IconButton onClick={()=>remove(emp.id)}><DeleteIcon/></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  );
}
