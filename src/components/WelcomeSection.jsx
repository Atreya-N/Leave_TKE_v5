function WelcomeSection({ username = "Employee" }) {
  return (
    <div className="welcome-section">
      <div>
        <h1>Welcome, {username}!</h1>
        <p>
          Manage your leave applications and track their status.
        </p>
      </div>
    </div>
  );
}

export default WelcomeSection;
