import React from 'react';
import { Icons } from '@/ui/components/icons.jsx';

const Titlebar = ({ onMouseDown, version }) => {
  const handleMouseDown = (e) => {
    onMouseDown(e);
  };

  return (
    <div className="titlebar" onMouseDown={handleMouseDown}>
      <Icons.Surplus_ className="menu-icon" />
      {version && <div className="version-text">{version}</div>}
      <div className="title">Surplus+</div>
      <div className="credit">customized by shiroko</div>
    </div>
  );
};

export default Titlebar;
