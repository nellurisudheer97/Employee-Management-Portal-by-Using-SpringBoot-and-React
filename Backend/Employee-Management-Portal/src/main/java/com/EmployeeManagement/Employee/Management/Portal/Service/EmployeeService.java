package com.EmployeeManagement.Employee.Management.Portal.Service;

import com.EmployeeManagement.Employee.Management.Portal.Dto.EmployeeDto;
import java.util.List;

public interface EmployeeService {

    EmployeeDto createEmployee(EmployeeDto employeeDto);

    EmployeeDto getEmployeeById(Long employeeId);

    List<EmployeeDto> getAllEmployees();

    EmployeeDto updateEmployeeById(Long employeeId, EmployeeDto updatedEmployee);

    void deleteEmployee(Long employeeId);
}
