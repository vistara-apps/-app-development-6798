import React, { useState, useRef, useEffect } from 'react';

const EditableText = ({ 
  content, 
  onUpdate, 
  className = '', 
  showPreview = false,
  onClick,
  placeholder = 'Click to edit...'
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(content || '');
  const inputRef = useRef(null);

  useEffect(() => {
    setValue(content || '');
  }, [content]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = () => {
    if (showPreview) return;
    
    if (onClick) {
      onClick();
    }
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    if (onUpdate && value !== content) {
      onUpdate(value);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      setValue(content || '');
      setIsEditing(false);
    }
  };

  const handleBlur = () => {
    handleSave();
  };

  if (isEditing && !showPreview) {
    const isMultiline = className.includes('text-xl') || className.includes('text-lg');
    
    if (isMultiline) {
      return (
        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className={`${className} bg-transparent border-2 border-dashed border-purple-500 outline-none resize-none min-h-[2em]`}
          placeholder={placeholder}
          rows={Math.max(2, value.split('\n').length)}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className={`${className} bg-transparent border-2 border-dashed border-purple-500 outline-none w-full`}
        placeholder={placeholder}
      />
    );
  }

  return (
    <div
      onClick={handleClick}
      className={`${className} ${
        !showPreview 
          ? 'cursor-pointer hover:bg-gray-100 hover:bg-opacity-20 rounded px-2 py-1 transition-colors border-2 border-transparent hover:border-dashed hover:border-purple-300' 
          : ''
      }`}
      title={!showPreview ? 'Click to edit' : undefined}
    >
      {value || placeholder}
    </div>
  );
};

export default EditableText;