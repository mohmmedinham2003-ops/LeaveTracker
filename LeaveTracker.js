function getAllEmployees() {

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/getAllEmployee")
        .then(response => response.json())
        .then(result => {

            console.log(result);
            tblAllEmployee = document.getElementById("tblAllEmployee").value;

            result.forEach(employee => {
                tblAllEmployee.innerHTML += `
                    <tr>
                        <td>${employee.empId}</td>
                        <td>${employee.empName}</td>
                        <td>${employee.email}</td>
                        <td>${employee.deptName}</td>
                        <td>${employee.designation}</td>
                        <td>${employee.sickLeaveBalance}</td>
                        <td>${employee.paidLeaveBalance}</td>
                    </tr>
                
                `


            });

        });
}

getAllEmployees();