package com.EmployeeManagement.Employee.Management.Portal.Repository;

import com.EmployeeManagement.Employee.Management.Portal.Entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EmployeeRepository extends JpaRepository<Employee,Long> {
}
