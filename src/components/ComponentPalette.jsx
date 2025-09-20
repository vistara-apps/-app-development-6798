import React from 'react';
import { useDrag } from 'react-dnd';
import { 
  Type, 
  Image, 
  Button, 
  Square, 
  List, 
  Mail,
  CreditCard,
  BarChart3,
  Video,
  Map
} from 'lucide-react';

const componentTypes = [
  {
    category: 'Content',
    components: [
      { type: 'heading', name: 'Heading', icon: Type, description: 'Text headings (H1-H6)' },
      { type: 'paragraph', name: 'Paragraph', icon: Type, description: 'Body text content' },
      { type: 'image', name: 'Image', icon: Image, description: 'Images and media' },
      { type: 'video', name: 'Video', icon: Video, description: 'Video embeds' },
    ]
  },
  {
    category: 'Layout',
    components: [
      { type: 'container', name: 'Container', icon: Square, description: 'Layout container' },
      { type: 'columns', name: 'Columns', icon: List, description: 'Multi-column layout' },
      { type: 'spacer', name: 'Spacer', icon: Square, description: 'Vertical spacing' },
    ]
  },
  {
    category: 'Interactive',
    components: [
      { type: 'button', name: 'Button', icon: Button, description: 'Call-to-action buttons' },
      { type: 'form', name: 'Contact Form', icon: Mail, description: 'Contact/lead forms' },
      { type: 'payment', name: 'Payment Button', icon: CreditCard, description: 'Crypto payment button' },
    ]
  },
  {
    category: 'Advanced',
    components: [
      { type: 'analytics', name: 'Analytics', icon: BarChart3, description: 'Embedded analytics' },
      { type: 'map', name: 'Map', icon: Map, description: 'Location map' },
    ]
  }
];

export default function ComponentPalette() {
  return (
    <div className="p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Components</h3>
      
      <div className="space-y-6">
        {componentTypes.map((category) => (
          <div key={category.category}>
            <h4 className="text-sm font-medium text-gray-300 mb-3 uppercase tracking-wide">
              {category.category}
            </h4>
            <div className="space-y-2">
              {category.components.map((component) => (
                <DraggableComponent key={component.type} component={component} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quick Tips */}
      <div className="mt-8 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
        <h4 className="text-sm font-medium text-blue-300 mb-2">💡 Quick Tips</h4>
        <ul className="text-xs text-gray-300 space-y-1">
          <li>• Drag components to the canvas</li>
          <li>• Click to edit content inline</li>
          <li>• Use AI to generate content</li>
        </ul>
      </div>
    </div>
  );
}

function DraggableComponent({ component }) {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type: component.type, name: component.name },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const IconComponent = component.icon;

  return (
    <div
      ref={drag}
      className={`p-3 bg-white/5 border border-white/10 rounded-lg cursor-move hover:bg-white/10 transition-all group ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
          <IconComponent className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-medium text-sm">{component.name}</div>
          <div className="text-gray-400 text-xs truncate">{component.description}</div>
        </div>
      </div>
    </div>
  );
}