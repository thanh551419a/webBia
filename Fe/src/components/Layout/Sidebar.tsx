import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  return (
    <aside className="app-sidebar">
      <nav>
        <ul>
          <li><NavLink to="/inventory" className={({isActive}) => isActive ? 'active' : ''}>Kho hàng</NavLink></li>
          <li><NavLink to="/home" className={({isActive}) => isActive ? 'active' : ''}>Trang chủ</NavLink></li>
        </ul>
      </nav>
    </aside>
  );
}
