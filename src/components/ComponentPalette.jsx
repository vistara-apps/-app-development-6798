import React from 'react';
import { useDrag } from 'react-dnd';
import { 
  Type, 
  Image, 
  Square, 
  CreditCard, 
  List, 
  Star,
  MapPin,
  Play,
  Mail,
  MessageSquare
} from 'lucide-react';

const ComponentPalette = () => {
  const components = [
    {
      type: 'text',
      icon: Type,
      name: 'Text Block',
      description: 'Editable text content'
    },
    {
      type: 'image',
      icon: Image,
      name: 'Image',
      description: 'Upload or link images'
    },
    {
      type: 'button',
      icon: Square,
      name: 'Button',
      description: 'Call-to-action button'
    },
    {
      type: 'payment',
      icon: CreditCard,
      name: 'Payment Button',
      description: 'Stripe checkout button'
    },
    {
      type: 'list',
      icon: List,
      name: 'Feature List',
      description: 'Bulleted feature list'
    },
    {
      type: 'testimonial',
      icon: Star,
      name: 'Testimonial',
      description: 'Customer testimonial'
    },
    {
      type: 'map',
      icon: MapPin,
      name: 'Map',
      description: 'Embedded map'
    },
    {
      type: 'video',
      icon: Play,
      name: 'Video',
      description: 'Embedded video player'
    },
    {
      type: 'form',
      icon: Mail,
      name: 'Contact Form',
      description: 'Lead capture form'
    },
    {
      type: 'chat',
      icon: MessageSquare,
      name: 'Chat Widget',
      description: 'Customer support chat'
    }
  ];

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4 text-white">Components</h3>
      
      <div className="space-y-2">
        {components.map((component) => (
          <DraggableComponent key={component.type} component={component} />
        ))}
      </div>

      <div className="mt-8">
        <h4 className="text-md font-semibold mb-3 text-white">Templates</h4>
        <div className="space-y-2">
          <TemplateItem name="Hero Section" description="Header with CTA" />
          <TemplateItem name="Feature Grid" description="3-column features" />
          <TemplateItem name="Pricing Table" description="Subscription plans" />
          <TemplateItem name="Footer" description="Contact & links" />
        </div>
      </div>
    </div>
  );
};

const DraggableComponent = ({ component }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'component',
    item: { type: component.type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      className={`p-3 bg-gray-800 border border-gray-700 rounded-lg cursor-move hover:border-purple-500 transition-colors ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center">
          <component.icon className="w-4 h-4 text-gray-300" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-white">{component.name}</h4>
          <p className="text-xs text-gray-400">{component.description}</p>
        </div>
      </div>
    </div>
  );
};

const TemplateItem = ({ name, description }) => (
  <div className="p-3 bg-gray-800/50 border border-gray-700 rounded-lg cursor-pointer hover:border-purple-500 transition-colors">
    <h4 className="text-sm font-medium text-white">{name}</h4>
    <p className="text-xs text-gray-400">{description}</p>
  </div>
);

export default ComponentPalette;