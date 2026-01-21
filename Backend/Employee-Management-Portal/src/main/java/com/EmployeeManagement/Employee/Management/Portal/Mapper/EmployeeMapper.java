package com.EmployeeManagement.Employee.Management.Portal.Mapper;
import com.EmployeeManagement.Employee.Management.Portal.Entity.Employee;
import com.EmployeeManagement.Employee.Management.Portal.Dto.EmployeeDto;

public class EmployeeMapper {

    public static EmployeeDto mapToEmployeeDto(Employee employee) {
        return new EmployeeDto(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getMobile()
        );
    }

    public static Employee mapToEmployee(EmployeeDto employeeDto) {
        return new Employee(
                employeeDto.getId(),
                employeeDto.getFirstName(),
                employeeDto.getLastName(),
                employeeDto.getEmail(),
                employeeDto.getMobile()
        );
    }
}
