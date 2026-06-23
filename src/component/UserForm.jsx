import React, { useState } from 'react'

function UserForm() {
    const[form,setForm]=useState({
        name:"",email:"",password:"",dob:"",phone:""
    })
    const[submittedData,setSubmittedData]=useState(null)
    const[isSubmit,setSubmit]=useState(false);
    const handleSubmit=(e)=>{
        e.preventDefault();//stop reloading of pages
        setSubmittedData(form);
        setSubmit(true);
    }
  return (
    <div style={{width:'400px',margin:'auto',marginTop:'50px'}}>
        <h2>Registration Form</h2>
        {!isSubmit &&
        <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input type="text" name="name" onChange={(e)=>setForm({...form,name:e.target.value})} /><br/>
            <label>Email:</label>
            <input type="email" name="email" onChange={(e)=>setForm({...form,email:e.target.value})} /><br/>
            <label>Password:</label>
            <input type="password" name='password' onChange={(e)=>setForm({...form,password:e.target.value})}/><br/>
            <label>Date of Birth:</label>
            <input type="date" name="dob" onChange={(e)=>setForm({...form,dob:e.target.value})} /><br/>
            <label>Phone:</label>
            <input type="tel" name="phone" onChange={(e)=>setForm({...form,phone:e.target.value})} /><br/>
            <button type="submit">Submit</button>
        </form>
}
      {submittedData && (
        <>
        <h2>User Info:</h2>
        <p>Name: {submittedData.name}</p>
        <p>Email: {submittedData.email}</p>
        <p>Password:{submittedData.password}</p>
        <p>Date of Birth: {submittedData.dob}</p>
        <p>Phone: {submittedData.phone}</p>
        </>
      )}
    </div>
  )
}

export default UserForm
