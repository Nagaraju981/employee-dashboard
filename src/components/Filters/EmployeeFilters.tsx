import { TextField, Select, MenuItem } from "@mui/material";

export default function EmployeeFilters({search,setSearch,gender,setGender,status,setStatus}:any){
  return (
    <>
      <TextField label="Search Name" sx={{ mr:2 }} onChange={e=>setSearch(e.target.value)} />
      <Select value={gender} displayEmpty sx={{ mr:2 }} onChange={e=>setGender(e.target.value)}>
        <MenuItem value="">All Genders</MenuItem>
        <MenuItem value="Male">Male</MenuItem>
        <MenuItem value="Female">Female</MenuItem>
      </Select>
      <Select value={status} displayEmpty onChange={e=>setStatus(e.target.value)}>
        <MenuItem value="">All Status</MenuItem>
        <MenuItem value="active">Active</MenuItem>
        <MenuItem value="inactive">Inactive</MenuItem>
      </Select>
    </>
  );
}
