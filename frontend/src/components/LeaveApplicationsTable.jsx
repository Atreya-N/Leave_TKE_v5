
const leaveApplications = [
  {
    id: 101,
    type: "Annual Leave",
    start: "2026-12-15",
    end: "2026-12-17",
    reason: "Family vacation",
    status: "Pending",
    remarks: "",
  },
  {
    id: 102,
    type: "Sick Leave",
    start: "2026-12-05",
    end: "2026-12-06",
    reason: "Medical appointment",
    status: "Approved",
    remarks: "Approved by manager",
  },
  {
    id: 103,
    type: "Casual Leave",
    start: "2026-11-20",
    end: "2026-11-20",
    reason: "Personal work",
    status: "Rejected",
    remarks: "Insufficient leave balance",
  },
];

function LeaveApplicationsTable() {
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this leave application?"
    );

    if (confirmed) {
      console.log("Delete request:", id);
    }
  };

  return (
    <section id="my-leaves" className="dashboard-section">
      <div className="dashboard-card">

        <div className="section-heading">
          <div>
            <h2>My Leave Applications</h2>
            <p>View and manage all your submitted leave requests.</p>
          </div>

          <a href="#apply-leave" className="apply-btn">
            + Apply for Leave
          </a>
        </div>

        <div className="table-wrapper">
          <table className="dashboard-table">

            <thead>
              <tr>
                <th>Request ID</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Manager Remarks</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {leaveApplications.length > 0 ? (
                leaveApplications.map((leave) => (
                  <tr key={leave.id}>

                    <td className="request-id">
                      #{leave.id}
                    </td>

                    <td>{leave.type}</td>
                    <td>{leave.start}</td>
                    <td>{leave.end}</td>

                    <td className="reason-cell">
                      {leave.reason}
                    </td>

                    <td>
                      <span
                        className={`status-badge status-${leave.status.toLowerCase()}`}
                      >
                        {leave.status}
                      </span>
                    </td>

                    <td className="remarks-cell">
                      {leave.remarks || (
                        <span className="no-remarks">
                          No remarks yet
                        </span>
                      )}
                    </td>

                    <td className="action-cell">
                      {leave.status === "Pending" ? (
                        <div className="action-buttons">

                          <button
                            className="edit-btn"
                            title="Edit Leave Application"
                            onClick={() =>
                              console.log("Edit request:", leave.id)
                            }
                          >
                            ✎
                          </button>

                          <button
                            className="delete-btn"
                            title="Delete Leave Application"
                            onClick={() => handleDelete(leave.id)}
                          >
                            🗑
                          </button>

                        </div>
                      ) : (
                        <span className="action-unavailable">
                          —
                        </span>
                      )}
                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="dashboard-empty">
                    No leave applications found.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>

      </div>
    </section>
  );
}

export default LeaveApplicationsTable;
