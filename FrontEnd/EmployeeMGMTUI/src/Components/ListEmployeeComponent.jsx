import React,{useEffect, useState}from 'react'
import { deleteEmployee, listEmployees } from '../Services/EmployeeService'
import { useNavigate } from 'react-router-dom'

const EmployeeComponent = () => {
    const[employees,setemployees]=useState([])
    const navigator=useNavigate();

    useEffect(()=>{
        allEmployees();
    },[])   
    function allEmployees(){
         listEmployees().then((response)=>{
            setemployees(response.data)
        }).catch(error =>{
            console.error(error);
        }
        )
        
    }
    function addnewEmployee(){
        navigator("/add-employee") 

    }
    function updateEmployee(id){
        navigator(`/edit-employee/${id}`)
         
    }

    function removeEmployee(id){
        console.log(id);
        deleteEmployee(id).then((response)=>{
            allEmployees();

        }).catch(error=>{
            console.error(error);
        })
    }
    
  return (
    <div className="container-fluid min-vh-100 mt-4">
    <h2 className="text-center" >List of Employees</h2>
    <button className="btn btn-primary btn-sm" onClick={addnewEmployee}>Add Employee</button>

    <div className="table-responsive">
        <table className="table table-striped table-bordered w-100">
            <thead className="table-dark">
                <tr>
                    <th>Employee ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {employees.map(employee => (
                    <tr key={employee.id}>
                        <td>{employee.id}</td>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.email}</td>
                        <td>{employee.mobile}</td>
                        <td>
                            <button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button>
                            <button type="button" class="btn btn-danger" onClick={()=>removeEmployee(employee.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
</div>


  )
}

export default EmployeeComponent; 