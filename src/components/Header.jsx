import React from 'react'

function Header({ loggedIn, onLogout }) {
  return (
    <header>
      <h1>Attendance App</h1>
      {loggedIn && <button onClick={onLogout}>Logout</button>}
    </header>
  )
}

export default Header;
