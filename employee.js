
function requestLeave() {

    let leave = {

        leaveId: 0,

        empId: Number(
            document.getElementById("txtLeaveEmpId").value
        ),

        leaveDate: new Date().toISOString(),

        fromDate:
            document.getElementById("txtFromDate").value,

        toDate:
            document.getElementById("txtToDate").value,

        reason:
            document.getElementById("txtLeaveReason").value,

        leaveType:
            document.getElementById("txtRequestLeaveType").value
    };


    console.log(leave);


    fetch("https://api.freeprojectapi.com/api/LeaveTracker/request", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(leave)

    })
    .then(response => response.json())
    .then(result => {

        console.log(result);

        alert("Leave Request Submitted");

    })
    .catch(error => {

        console.log(error);

    });
}

function getMyLeaveRequests() {

    let empId = document.getElementById("txtLeaveRequestEmpId").value;

    fetch(`https://api.freeprojectapi.com/api/LeaveTracker/GetLeaveRequestsbyEmpId?empid=${empId}`)
        .then(response => response.json())
        .then(result => {

            console.log(result);

            let tblMyLeaveRequests =
                document.getElementById("tblMyLeaveRequests");

            tblMyLeaveRequests.innerHTML = "";

            result.forEach(leave => {

                tblMyLeaveRequests.innerHTML += `

                    <tr>

                        <td>${leave.leaveId}</td>

                        <td>${leave.empId}</td>

                        <td>${leave.empName}</td>

                        <td>${leave.leaveType}</td>

                        <td>${leave.fromDate}</td>

                        <td>${leave.toDate}</td>

                        <td>${leave.reason}</td>

                        <td>${leave.leaveDate}</td>

                    </tr>

                `;

            });

        })
        .catch(error => {

            console.log(error);

        });
}


function getEmployeeDashboard() {

    let empId = document.getElementById("txtDashboardEmpId").value;

    fetch(`https://api.freeprojectapi.com/api/LeaveTracker/dashboard/${empId}`)
        .then(response => response.json())
        .then(result => {

            console.log(result);

            document.getElementById("lblEmpId").innerText =
                result.empId;

            document.getElementById("lblEmpName").innerText =
                result.empName;

            document.getElementById("lblDepartment").innerText =
                result.department;

            document.getElementById("lblDesignation").innerText =
                result.designation;



            document.getElementById("lblPaidAvailable").innerText =
                result.leaveSummary.paidLeave.available;

            document.getElementById("lblPaidTaken").innerText =
                result.leaveSummary.paidLeave.taken;



            document.getElementById("lblSickAvailable").innerText =
                result.leaveSummary.sickLeave.available;

            document.getElementById("lblSickTaken").innerText =
                result.leaveSummary.sickLeave.taken;



            document.getElementById("lblTotalAvailable").innerText =
                result.leaveSummary.total.totalAvailable;

            document.getElementById("lblTotalTaken").innerText =
                result.leaveSummary.total.totalTaken;

        })
        .catch(error => {

            console.log(error);

        });

}











document.getElementById("switchAdmin").addEventListener("change", function () {

    if (this.checked) {

        window.location.href = "leaveTracker.html";

    }

});