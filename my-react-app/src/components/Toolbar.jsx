import React from 'react';

const Toolbar = ({ settings, setSettings, onClear, onDelete }) => {
  return (
    <div className="toolbar">
      <div className="tool-group">
        <label>צבע: </label>
        <input 
          type="color" 
          value={settings.color} 
          onChange={(e) => setSettings({...settings, color: e.target.value})} 
        />
      </div>

      <div className="tool-group">
        <label>גודל: </label>
        <select value={settings.fontSize} onChange={(e) => setSettings({...settings, fontSize: e.target.value})}>
          <option value="24px">רגיל</option>
          <option value="40px">גדול</option>
          <option value="60px">ענק</option>
        </select>
      </div>

      <button 
        className={settings.isBold ? 'active-btn' : ''} 
        onClick={() => setSettings({...settings, isBold: !settings.isBold})}
      >
        <strong>B</strong>
      </button>

      <button onClick={() => setSettings({...settings, language: settings.language === 'HE' ? 'EN' : 'HE'})}>
        🌐 {settings.language === 'HE' ? 'עבור לאנגלית' : 'עבור לעברית'}
      </button>

      {settings.language === 'EN' && (
        <button onClick={() => setSettings({...settings, isUpper: !settings.isUpper})}>
          {settings.isUpper ? 'ABC' : 'abc'}
        </button>
      )}

      <div className="actions">
        <button className="danger" onClick={onDelete}>מחיקה</button>
        <button className="danger" onClick={onClear}>ניקוי</button>
      </div>
    </div>
  );
};

export default Toolbar;