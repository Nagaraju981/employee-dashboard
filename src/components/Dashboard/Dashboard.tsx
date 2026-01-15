import { useState, useEffect } from "react";
import { Container, Button, Typography } from "@mui/material";
import EmployeeTable from "./EmployeeTable";
import EmployeeForm from "../Employee/EmployeeForm";
import SummaryCards from "./SummaryCards";
import { getEmployees, logout } from "../../utils/storage";
import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const [open,setOpen]=useState(false);
  const [edit,setEdit]=useState<any>(null);
  const [employees,setEmployees]=useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(()=>setEmployees(getEmployees()),[open]);

  return (
    <Container sx={{ mt:4 }}>
      <Typography variant="h4" gutterBottom>Employee Management Dashboard</Typography>
      <Button variant="contained" sx={{ position: "absolute", top: 36, right: 191 }} onClick={() => {logout(); navigate("/login");}}>Logout</Button>
      <SummaryCards employees={employees} />
      <Button variant="contained" onClick={()=>{setEdit(null);setOpen(true)}}>
        Add Employee
      </Button>
      <EmployeeTable onEdit={(e:any)=>{setEdit(e);setOpen(true)}} />
      <EmployeeForm open={open} onClose={()=>setOpen(false)} editData={edit} />
    </Container>
  );
}
