import React, { useState } from 'react';
import { useDrop } from 'react-dnd';
import EditableText from './EditableText';
import StripeCheckoutButton from './StripeCheckoutButton';

export default function PageBuilderCanvas({ pageData, setPageData, previewMode }) {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const [{ isOver }, drop] = useDrop({
    accept: 'component',
    drop: (item, monitor) => {
      const clientOffset = monitor.getClientOffset();
      if (clientOffset) {
        addComponent(item.type, item.name);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const addComponent = (type, name) => {
    const newComponent = {
      id: Date.now(),
      type,
      name,
      content: getDefaultContent(type),
      styles: getDefaultStyles(type),
    };

    setPageData({
      ...pageData,
      components: [...pageData.components, newComponent],
    });
  };

  const updateComponent = (id, updates) => {
    setPageData({
      ...pageData,
      components: pageData.components.map(comp => 
        comp.id === id ? { ...comp, ...updates } : comp
      ),
    });
  };

  const deleteComponent = (id) => {
    setPageData({
      ...pageData,
      components: pageData.components.filter(comp => comp.id !== id),
    });
  };

  const getDefaultContent = (type) => {
    switch (type) {
      case 'heading':
        return { text: 'Your Heading Here', level: 1 };
      case 'paragraph':
        return { text: 'Your paragraph content goes here. Click to edit this text.' };
      case 'button':
        return { text: 'Click Here', url: '#' };
      case 'image':
        return { src: '/api/placeholder/400/300', alt: 'Placeholder image' };
      case 'form':
        return { 
          fields: [
            { type: 'text', name: 'name', label: 'Name', required: true },
            { type: 'email', name: 'email', label: 'Email', required: true },
            { type: 'textarea', name: 'message', label: 'Message', required: false },
          ],
          submitText: 'Send Message'
        };
      case 'payment':
        return { text: 'Pay Now', amount: '$10', description: 'Payment' };
      default:
        return {};
    }
  };

  const getDefaultStyles = (type) => {
    switch (type) {
      case 'heading':
        return { 
          fontSize: 'text-4xl', 
          fontWeight: 'font-bold', 
          color: 'text-gray-900',
          textAlign: 'text-center',
          margin: 'mb-6'
        };
      case 'paragraph':
        return { 
          fontSize: 'text-lg', 
          color: 'text-gray-600',
          textAlign: 'text-center',
          margin: 'mb-4'
        };
      case 'button':
        return { 
          bg: 'bg-blue-600 hover:bg-blue-700',
          text: 'text-white',
          padding: 'px-8 py-3',
          rounded: 'rounded-lg',
          display: 'inline-block'
        };
      default:
        return {};
    }
  };

  const renderComponent = (component) => {
    const commonProps = {
      key: component.id,
      className: `component-wrapper ${selectedComponent === component.id ? 'selected' : ''} group relative`,
      onClick: () => setSelectedComponent(component.id),
    };

    const deleteButton = selectedComponent === component.id && (
      <button
        onClick={(e) => {
          e.stopPropagation();
          deleteComponent(component.id);
          setSelectedComponent(null);
        }}
        className="absolute top-2 right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity z-10"
      >
        ×
      </button>
    );

    switch (component.type) {
      case 'heading':
        const HeadingTag = `h${component.content.level}`;
        return (
          <div {...commonProps}>
            {deleteButton}
            <EditableText
              as={HeadingTag}
              value={component.content.text}
              onChange={(text) => updateComponent(component.id, { 
                content: { ...component.content, text } 
              })}
              className={`${component.styles.fontSize} ${component.styles.fontWeight} ${component.styles.color} ${component.styles.textAlign} ${component.styles.margin}`}
            />
          </div>
        );

      case 'paragraph':
        return (
          <div {...commonProps}>
            {deleteButton}
            <EditableText
              as="p"
              value={component.content.text}
              onChange={(text) => updateComponent(component.id, { 
                content: { ...component.content, text } 
              })}
              className={`${component.styles.fontSize} ${component.styles.color} ${component.styles.textAlign} ${component.styles.margin}`}
            />
          </div>
        );

      case 'button':
        return (
          <div {...commonProps}>
            {deleteButton}
            <div className={component.styles.textAlign === 'text-center' ? 'text-center' : ''}>
              <EditableText
                as="button"
                value={component.content.text}
                onChange={(text) => updateComponent(component.id, { 
                  content: { ...component.content, text } 
                })}
                className={`${component.styles.bg} ${component.styles.text} ${component.styles.padding} ${component.styles.rounded} ${component.styles.display} font-medium transition-colors`}
              />
            </div>
          </div>
        );

      case 'image':
        return (
          <div {...commonProps}>
            {deleteButton}
            <div className="text-center">
              <div className="inline-block bg-gray-200 rounded-lg overflow-hidden">
                <div className="w-64 h-40 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <span className="text-gray-600">Image Placeholder</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'form':
        return (
          <div {...commonProps}>
            {deleteButton}
            <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-lg">
              <form className="space-y-4">
                {component.content.fields.map((field, index) => (
                  <div key={index}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows="3"
                      />
                    ) : (
                      <input
                        type={field.type}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    )}
                  </div>
                ))}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  {component.content.submitText}
                </button>
              </form>
            </div>
          </div>
        );

      case 'payment':
        return (
          <div {...commonProps}>
            {deleteButton}
            <div className="text-center">
              <StripeCheckoutButton
                amount={component.content.amount}
                description={component.content.description}
                buttonText={component.content.text}
              />
            </div>
          </div>
        );

      default:
        return (
          <div {...commonProps}>
            {deleteButton}
            <div className="p-4 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg text-center">
              <span className="text-gray-500">{component.name}</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`h-full ${previewMode === 'mobile' ? 'max-w-sm mx-auto' : ''}`}>
      <div
        ref={drop}
        className={`h-full bg-white overflow-y-auto transition-all duration-300 ${
          isOver ? 'bg-blue-50' : ''
        }`}
        onClick={() => setSelectedComponent(null)}
      >
        <div className="min-h-full p-8">
          {pageData.components.length === 0 ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🎨</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Start Building Your Page
                </h3>
                <p className="text-gray-500 mb-4">
                  Drag components from the palette or use AI to generate content
                </p>
                <div className="inline-flex items-center space-x-2 text-blue-600 text-sm">
                  <span>Drop components here or</span>
                  <span className="font-medium">✨ Generate with AI</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {pageData.components.map(renderComponent)}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .component-wrapper {
          border: 2px solid transparent;
          border-radius: 8px;
          transition: border-color 0.2s;
        }
        .component-wrapper:hover {
          border-color: #3b82f6;
        }
        .component-wrapper.selected {
          border-color: #1d4ed8;
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1);
        }
      `}</style>
    </div>
  );
}