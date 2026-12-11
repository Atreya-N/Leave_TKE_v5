function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">L</span>
        <span className="sidebar-label">LeaveFlow</span>
      </div>

      <nav className="sidebar-menu">
        <a href="#overview" className="sidebar-link active">
          <span className="sidebar-icon">▦</span>
          <span className="sidebar-label">Overview</span>
        </a>

        <a href="#my-leaves" className="sidebar-link">
          <span className="sidebar-icon">▤</span>
          <span className="sidebar-label">My Leave Applications</span>
        </a>

        <a href="#apply-leave" className="sidebar-link">
          <span className="sidebar-icon">＋</span>
          <span className="sidebar-label">Apply for Leave</span>
        </a>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="sidebar-user-avatar">E</div>
          <div className="sidebar-user-info">
            <strong>Employee Name</strong>
            <span>Employee</span>
          </div>
        </div>

        <a href="#" className="sidebar-logout">
          <span>↪</span>
          <span className="sidebar-label">Logout</span>
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
