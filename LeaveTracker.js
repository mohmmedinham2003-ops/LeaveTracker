
function getAllEmployees() {

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/getAllEmployee")
        .then(response => response.json())
        .then(result => {

            console.log(result);
            let tblAllEmployee = document.getElementById("tblAllEmployee");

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

                        <td>
                        <div>
                            <button class="btn btn-danger" onclick="deleteEmployee(${employee.empId})">
                                Delete
                            </button>

                        </div>
                         </td>

                        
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

            let tblAllEmployee = document.getElementById("tblAllEmployee");

            tblAllEmployee.innerHTML = `
            <tr>
            <th>id</th>
            <th>name</th>
            <th>email</th>
            <th>deptName    </th>
            <th>designation</th>
            <th>sickLeaveBalance</th>
            <th>paidLeaveBalance</th>
        </tr>`;

            tblAllEmployee.innerHTML += `
        <tr>
                    <td>${result.empId}</td>
                    <td>${result.empName}</td>
                    <td>${result.email}</td>
                    <td>${result.deptName}</td>
                    <td>${result.designation}</td>
                    <td>${result.sickLeaveBalance}</td>
                    <td>${result.paidLeaveBalance}</td>
                </tr>
        `;

        })
        .catch(error => {
            console.log(error);
        });
}


function createEmployee() {

    let employee = {

        empId: 0,

        empName: document.getElementById("txtEmpName").value,

        contactNo: document.getElementById("txtContactNo").value,

        email: document.getElementById("txtEmail").value,

        deptName: document.getElementById("txtDeptName").value,

        designation: document.getElementById("txtDesignation").value,

        createdDate: new Date().toISOString(),

        userName: document.getElementById("txtUserName").value,

        password: document.getElementById("txtPassword").value,

        sickLeaveBalance: 10,

        paidLeaveBalance: 10,

        role: "Employee"
    };


    console.log(employee);

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/CreateNewEmployee", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
        .then(response => response.json())
        .then(result => {

            console.log(result);
            alert("Employee Created");

        })
        .catch(error => {

            console.log(error);

        });
}


function updateEmployee() {

    let id = document.getElementById("txtUpdateId").value;

    let employee = {

        empId: Number(id),

        empName: document.getElementById("txtUpdateName").value,

        contactNo: document.getElementById("txtUpdateContact").value,

        email: document.getElementById("txtUpdateEmail").value,

        deptName: document.getElementById("txtUpdateDept").value,

        designation: document.getElementById("txtUpdateDesignation").value,

        createdDate: new Date().toISOString(),

        userName: document.getElementById("txtUpdateUsername").value,

        password: document.getElementById("txtUpdatePassword").value,

        sickLeaveBalance: 10,

        paidLeaveBalance: 10,

        role: "Employee"
    };


    console.log(employee);


    fetch(`https://api.freeprojectapi.com/api/LeaveTracker/UpdateEmployee?id=${id}`, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(employee)

    })
        .then(response => response.json())
        .then(result => {

            console.log(result);

        })
        .catch(error => {

            console.log(error);

        });
}

function deleteEmployee(empId) {

    fetch(`https://api.freeprojectapi.com/api/LeaveTracker/DeleteEmployee?id=${empId}`, {
        method: "DELETE"

    })
        .then(response => {

            if (response.ok) {

                alert("Employee Deleted Successfully!");
                location.reload();

            } else {

                alert("Failed to delete employee");

            }

        })
        .catch(error => {

            console.log(error);
            alert("Something went wrong");

        });

}

function addLeaveBalance() {

    let balance = {
        balanceId: 0,

        empId: Number(document.getElementById("txtBalanceEmpId").value),


        updatedDate: new Date().toISOString(),

        count: Number(
            document.getElementById("txtLeaveCount").value
        ),

        updateBy: 360,

        leaveType: document.getElementById("txtLeaveType").value
    };

    console.log(balance);

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/AddLeaveBalance", {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(balance)

    })
        .then(response => response.json())
        .then(result => {

            console.log(result);

            alert("Leave Balance Added");

        })
        .catch(error => {

            console.log(error);

        });


}

function deleteLeaveBalance() {

    let balanceId = document.getElementById("txtBalanceId").value;

    console.log("Deleting balance:", balanceId);

    fetch(`https://api.freeprojectapi.com/api/LeaveTracker/deleteBalanceById?id=${balanceId}`, {

        method: "DELETE"

    })
    .then(response => {

        console.log("Status:", response.status);

        if (response.ok) {

            alert("Balance Deleted Successfully!");

            location.reload();

        } else {

            alert("Failed to delete Balance");

        }

    })
    .catch(error => {

        console.log(error);

        alert("Something went wrong");

    });
}

function getLeaveRequests() {

    fetch("https://api.freeprojectapi.com/api/LeaveTracker/request")
        .then(response => response.json())
        .then(result => {

            result.forEach(leave => {

                document.getElementById("tblLeaveRequests").innerHTML += `
                    <tr>
                        <td>${leave.leaveId}</td>
                        <td>${leave.empName}</td>
                        <td>${leave.leaveType}</td>
                        <td>${leave.fromDate}</td>
                        <td>${leave.toDate}</td>
                        <td>${leave.reason}</td>
                    </tr>
                `;

            });

        });
}

getLeaveRequests();























document.getElementById("switchAdmin").addEventListener("change", function () {

    if (!this.checked) {

        window.location.href = "employee.html";

    }

});