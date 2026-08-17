function getAllEmployees() {

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/getAllEmployee")
        .then(response => response.json())
        .then(result => {

            console.log(result);

            result.forEach(employee => {

                console.log(employee.empId);
                console.log(employee.empName);
                console.log(employee.sickLeaveBalance);
                console.log(employee.paidLeaveBalance);

            });

        });
}

getAllEmployees();