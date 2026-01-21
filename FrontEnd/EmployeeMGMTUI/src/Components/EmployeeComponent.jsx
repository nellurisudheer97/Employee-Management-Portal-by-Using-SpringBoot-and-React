import React, { useState, useEffect } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../Services/EmployeeService';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');

  const [errors, seterrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    mobile: ''
  });

  const navigator = useNavigate();
  const { id } = useParams();

  // Fetch employee for update
  useEffect(() => {
    if (id) {
      getEmployee(id).then((response) => {
        setFirstName(response.data.firstName);
        setLastName(response.data.lastName);
        setEmail(response.data.email);
        setMobile(response.data.mobile?.toString() || '');
      }).catch(error => {
        console.error(error);
      });
    }
  }, [id]);

  const saveorUpdateEmployee = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const employee = { firstName, lastName, email, mobile };
      console.log(employee);

      if (id) {
        updateEmployee(id, employee).then((response) => {
          console.log(response.data);
          navigator('/employees');
        }).catch(error => {
          console.error(error);
        });
      } else {
        createEmployee(employee).then((response) => {
          console.log(response.data);
          navigator('/employees');
        }).catch(error => {
          console.error(error);
        });
      }
    }
  };

  function validateForm() {
    let valid = true;
    const errorsCopy = { ...errors };

    if (firstName.trim()) {
      errorsCopy.firstName = '';
    } else {
      errorsCopy.firstName = 'First name is required';
      valid = false;
    }

    if (lastName.trim()) {
      errorsCopy.lastName = '';
    } else {
      errorsCopy.lastName = 'Last name is required';
      valid = false;
    }

    if (email.trim()) {
      errorsCopy.email = '';
    } else {
      errorsCopy.email = 'Email is required';
      valid = false;
    }

    if (mobile && mobile.trim()) {
      errorsCopy.mobile = '';
    } else {
      errorsCopy.mobile = 'Mobile number is required';
      valid = false;
    }

    seterrors(errorsCopy);
    return valid;
  }

  function PageTitle() {
    if (id) {
      return <h2 className="text-center">Update Employee</h2>;
    } else {
      return <h2 className="text-center">Add Employee</h2>;
    }
  }

  return (
    <div className="container">
      <br />
      <div className="row">
        <div className="card col-md-6 offset-md-3">
          {PageTitle()}

          <div className="card-body">
            <form>

              <div className="form-group mb-2">
                <label className="form-label">FIRST NAME</label>
                <input
                  type="text"
                  placeholder="Enter the First Name"
                  name="firstName"
                  value={firstName}
                  className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                  onChange={(e) => setFirstName(e.target.value)}
                />
                {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">LAST NAME</label>
                <input
                  type="text"
                  placeholder="Enter the Last Name"
                  name="lastName"
                  value={lastName}
                  className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                  onChange={(e) => setLastName(e.target.value)}
                />
                {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">EMAIL</label>
                <input
                  type="email"
                  placeholder="Enter the Email ID"
                  name="email"
                  value={email}
                  className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="form-group mb-2">
                <label className="form-label">MOBILE</label>
                <input
                  type="text"
                  placeholder="Enter the Mobile Number"
                  name="mobile"
                  value={mobile}
                  className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
                  onChange={(e) => setMobile(e.target.value)}
                />
                {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
              </div>

              <button
                type="button"
                className="btn btn-success"
                onClick={saveorUpdateEmployee}
              >
                Submit
              </button>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
