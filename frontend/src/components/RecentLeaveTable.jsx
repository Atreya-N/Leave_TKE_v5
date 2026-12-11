
const recentLeaves = [
  {
    id: 101,
    type: "Annual Leave",
    start: "2026-12-15",
    end: "2026-12-17",
    status: "Pending",
  },
  {
    id: 102,
    type: "Sick Leave",
    start: "2026-12-05",
    end: "2026-12-06",
    status: "Approved",
  },
  {
    id: 103,
    type: "Casual Leave",
    start: "2026-11-20",
    end: "2026-11-20",
    status: "Rejected",
  },
];

function RecentLeaveTable() {
  return (
    <div className="dashboard-card">
      <div className="section-heading">
        <div>
          <h2>Recent Leave Activity</h2>
          <p>Your latest leave applications.</p>
        </div>

        <a href="#my-leaves" className="view-all-link">
          View all →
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
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {recentLeaves.length > 0 ? (
              recentLeaves.slice(0, 5).map((leave) => (
                <tr key={leave.id}>
                  <td className="request-id">#{leave.id}</td>
                  <td>{leave.type}</td>
                  <td>{leave.start}</td>
                  <td>{leave.end}</td>
                  <td>
                    <span
                      className={`status-badge status-${leave.status.toLowerCase()}`}
                    >
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="dashboard-empty">
                  You have not submitted any leave applications yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentLeaveTable;
