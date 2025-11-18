import React from 'react';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-left">
        <h1>Quản lý kho - Billiard</h1>
      </div>
      <div className="header-right">
        <div className="user-badge">Admin</div>
      </div>
    </header>
  );
}
