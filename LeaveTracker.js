function getAllEmployees() {

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/getAllEmployee")
        .then(response => response.json())
        .then(result => {

            console.log(result);
            tblAllEmployee = document.getElementById("tblAllEmployee");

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

        })
        .catch(error => {
            console.log(error);
            
        })
}

getAllEmployees();

function getEmployeeById() {

    let id = document.getElementById("txtEmployeeId").value;

    fetch(`https://api.freeprojectapi.com/api/LeaveTracker/getEmployeeById?id=${id}`)
        .then(response => response.json())
        .then(result => {

            console.log(result);

        })
        .catch(error => {
            console.log(error);
        });
}