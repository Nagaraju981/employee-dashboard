import { Dialog,DialogContent,DialogTitle,TextField,Button,Select,MenuItem,Switch } from "@mui/material";
import { useEffect,useState } from "react";
import { getEmployees, saveEmployees } from "../../utils/storage";
import { v4 as uuid } from "uuid";

const states=["Telangana","Karnataka","Maharashtra","Tamil Nadu"];

export default function EmployeeForm({ open,onClose,editData }:any){
  const [form,setForm]=useState<any>({
    name:"",gender:"",dob:"",state:"",active:true,image:""
  });

  useEffect(()=>{ if(editData) setForm(editData); },[editData]);

  const handleImage=(e:any)=>{
    const file=e.target.files[0];
    const reader=new FileReader();
    reader.onload=()=>setForm({...form,image:reader.result});
    reader.readAsDataURL(file);
  };

  const save=()=>{
    if(!form.name||!form.gender||!form.dob||!form.state||!form.image){
      alert("All fields required"); return;
    }
    const list=getEmployees();
    const updated=editData
      ? list.map((e:any)=>e.id===form.id?form:e)
      : [...list,{...form,id:uuid()}];

    saveEmployees(updated); onClose(); window.location.reload();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{editData?"Edit":"Add"} Employee</DialogTitle>
      <DialogContent>
        <TextField label="Full Name" fullWidth sx={{mt:2}}
          value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>
        <Select fullWidth sx={{mt:2}} value={form.gender}
          onChange={e=>setForm({...form,gender:e.target.value})}>
          <MenuItem value="Male">Male</MenuItem>
          <MenuItem value="Female">Female</MenuItem>
        </Select>
        <TextField type="date" fullWidth sx={{mt:2}}
          onChange={e=>setForm({...form,dob:e.target.value})}/>
        <Select fullWidth sx={{mt:2}} value={form.state}
          onChange={e=>setForm({...form,state:e.target.value})}>
          {states.map(s=><MenuItem key={s} value={s}>{s}</MenuItem>)}
        </Select>
        <input type="file" accept="image/*" onChange={handleImage} />
        {form.image && <img src={form.image} width={80} alt="Employee preview"/>}
        <Switch checked={form.active} onChange={e=>setForm({...form,active:e.target.checked})} />
        <Button sx={{mt:3}} variant="contained" onClick={save}>Save</Button>
      </DialogContent>
    </Dialog>
  );
}
