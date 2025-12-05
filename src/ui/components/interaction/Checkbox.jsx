import React, { useState } from 'react';

const Checkbox = ({ id, label, checked, onChange, style = {}, warning = false }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleClick = (e) => {
    if (e.target.type !== 'checkbox') {
      onChange(!checked);
    }
  };

  return (
    <div 
      className="checkbox-item" 
      style={{
        ...style,
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        ...(isFocused && {
          boxShadow: '0 0 12px rgba(110, 219, 114, 0.3)',
        }),
      }} 
      onClick={handleClick}
    >
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => {
            e.stopPropagation();
            onChange(e.target.checked);
          }}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`checkbox ${checked ? 'checkbox-checked' : ''}`}
        />
        <div className="checkbox-visual">
          {checked && (
            <svg 
              className="checkbox-checkmark" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="3"
            >
              <path d="M20 6L9 17L4 12" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      </div>
      <label 
        htmlFor={id} 
        className="checkbox-item-label" 
        onClick={(e) => e.stopPropagation()}
      >
        {label}
      </label>
      {warning && (
        <span className="risky-label" style={{ marginLeft: '0.5rem' }}>
          ⚠ RISKY
        </span>
      )}
    </div>
  );
};

export const WarningCheckbox = (props) => {
  const isChecked = props.checked;
  return <Checkbox {...props} warning={props.shouldWarning?.(isChecked) ?? false} />;
};

export default Checkbox;
