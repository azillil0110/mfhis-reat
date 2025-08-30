
export default function ProfileHeader(){
    return(        <header className="topbar">
          <div />
          <div className="topbar-right">
            <button className="icon-btn" aria-label="Settings">⚙️</button>
            <button className="icon-btn" aria-label="Notifications">🔔</button>
            <div className="profile">
              <img
                src="https://ui-avatars.com/api/?name=Alejandra+Burgos"
                alt="Admin"
              />
              <div className="profile-info">
                <strong>Alejandro Burgos Jr.</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>)
}