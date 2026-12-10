
const statistics = [
  {
    label: "Total Applications",
    value: 12,
    description: "All submitted requests",
  },
  {
    label: "Pending Requests",
    value: 3,
    description: "Awaiting manager decision",
  },
  {
    label: "Approved Requests",
    value: 7,
    description: "Successfully approved",
  },
  {
    label: "Rejected Requests",
    value: 2,
    description: "Requests not approved",
  },
];

function Statistics() {
  return (
    <div className="stats-grid">
      {statistics.map((stat) => (
        <div className="stat-card" key={stat.label}>
          <div className="stat-label">{stat.label}</div>
          <div className="stat-value">{stat.value}</div>
          <div className="stat-description">
            {stat.description}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Statistics;
