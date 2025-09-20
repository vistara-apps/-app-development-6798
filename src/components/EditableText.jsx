import React, { useState, useRef, useEffect } from 'react';

export default function EditableText({ 
  as: Component = 'div', 
  value, 
  onChange, 
  className = '', 
  placeholder = 'Click to edit...',
  ...props 
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = (e) => {
    e.stopPropagation();
    setIsEditing(true);
    setEditValue(value);
  };

  const handleSave = () => {
    onChange(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(value);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    const InputComponent = Component === 'textarea' || editValue.length > 50 ? 'textarea' : 'input';
    
    return (
      <InputComponent
        ref={inputRef}
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleSave}
        onKeyDown={handleKeyDown}
        className={`${className} border-2 border-blue-500 bg-white rounded px-2 py-1 w-full`}
        style={{ minHeight: Component === 'textarea' ? '80px' : 'auto' }}
        {...props}
      />
    );
  }

  return (
    <Component
      onClick={handleClick}
      className={`${className} cursor-pointer hover:bg-blue-50 transition-colors rounded px-2 py-1 relative group`}
      {...props}
    >
      {value || (
        <span className="text-gray-400 italic">{placeholder}</span>
      )}
      <span className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 text-xs text-blue-500 bg-white px-1 rounded">
        ✏️
      </span>
    </Component>
  );
}