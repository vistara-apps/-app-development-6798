import React from 'react';
import EditableText from './EditableText';
import StripeCheckoutButton from './StripeCheckoutButton';

const PageBuilderCanvas = ({ 
  content, 
  viewMode, 
  showPreview, 
  selectedElement, 
  onSelectElement, 
  onUpdateContent 
}) => {
  if (!content) {
    return (
      <div className="h-96 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <h3 className="text-lg font-semibold mb-2">No content generated yet</h3>
          <p>Use AI to generate content for your page</p>
        </div>
      </div>
    );
  }

  const handleElementClick = (element, path) => {
    if (!showPreview) {
      onSelectElement({ ...element, path });
    }
  };

  const handleTextUpdate = (path, newText) => {
    onUpdateContent(path, newText);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <EditableText
            content={content.hero?.headline || 'Welcome to Our Platform'}
            onUpdate={(text) => handleTextUpdate('hero.headline', text)}
            className="text-4xl md:text-6xl font-bold mb-6"
            showPreview={showPreview}
            onClick={() => handleElementClick({ type: 'headline' }, 'hero.headline')}
          />
          
          <EditableText
            content={content.hero?.subheadline || 'Transform your business with our innovative solution'}
            onUpdate={(text) => handleTextUpdate('hero.subheadline', text)}
            className="text-xl md:text-2xl mb-8 opacity-90"
            showPreview={showPreview}
            onClick={() => handleElementClick({ type: 'subheadline' }, 'hero.subheadline')}
          />
          
          <StripeCheckoutButton
            text={content.hero?.cta || 'Get Started'}
            amount="29.99"
            className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-block"
          />
        </div>
      </section>

      {/* Sections */}
      {content.sections?.map((section, index) => (
        <Section
          key={index}
          section={section}
          index={index}
          showPreview={showPreview}
          onElementClick={handleElementClick}
          onTextUpdate={handleTextUpdate}
        />
      ))}

      {/* Default content if no sections */}
      {(!content.sections || content.sections.length === 0) && (
        <>
          {/* Features Section */}
          <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                  Key Features
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Discover what makes our platform special
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  { title: 'AI-Powered', description: 'Leverage artificial intelligence for better results' },
                  { title: 'Easy to Use', description: 'Intuitive interface designed for everyone' },
                  { title: 'Secure & Reliable', description: 'Enterprise-grade security and uptime' }
                ].map((feature, i) => (
                  <div key={i} className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <span className="text-white text-2xl font-bold">{i + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-20 px-4 bg-gray-50">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of satisfied customers today
              </p>
              <StripeCheckoutButton
                text="Start Your Journey"
                amount="29.99"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-block"
              />
            </div>
          </section>
        </>
      )}
    </div>
  );
};

const Section = ({ section, index, showPreview, onElementClick, onTextUpdate }) => {
  const sectionClasses = {
    features: 'py-20 px-4',
    testimonials: 'py-20 px-4 bg-gray-50',
    pricing: 'py-20 px-4',
    cta: 'py-20 px-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white'
  };

  const baseClass = sectionClasses[section.type] || 'py-20 px-4';

  return (
    <section className={baseClass}>
      <div className="max-w-6xl mx-auto">
        {section.title && (
          <div className="text-center mb-16">
            <EditableText
              content={section.title}
              onUpdate={(text) => onTextUpdate(`sections.${index}.title`, text)}
              className={`text-3xl md:text-4xl font-bold mb-4 ${
                section.type === 'cta' ? 'text-white' : 'text-gray-900'
              }`}
              showPreview={showPreview}
              onClick={() => onElementClick({ type: 'section-title' }, `sections.${index}.title`)}
            />
          </div>
        )}

        {section.type === 'features' && Array.isArray(section.content) && (
          <div className="grid md:grid-cols-3 gap-8">
            {section.content.map((feature, i) => (
              <div key={i} className="text-center p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">{i + 1}</span>
                </div>
                <EditableText
                  content={feature.title}
                  onUpdate={(text) => onTextUpdate(`sections.${index}.content.${i}.title`, text)}
                  className="text-xl font-semibold mb-2 text-gray-900"
                  showPreview={showPreview}
                />
                <EditableText
                  content={feature.description}
                  onUpdate={(text) => onTextUpdate(`sections.${index}.content.${i}.description`, text)}
                  className="text-gray-600"
                  showPreview={showPreview}
                />
              </div>
            ))}
          </div>
        )}

        {section.type === 'cta' && (
          <div className="text-center">
            <EditableText
              content={section.content}
              onUpdate={(text) => onTextUpdate(`sections.${index}.content`, text)}
              className="text-xl mb-8 opacity-90"
              showPreview={showPreview}
            />
            <StripeCheckoutButton
              text="Get Started Now"
              amount="29.99"
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-block"
            />
          </div>
        )}

        {section.type === 'pricing' && Array.isArray(section.content) && (
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {section.content.map((plan, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold mb-4">{plan.price}</div>
                <ul className="space-y-2 mb-6">
                  {plan.features?.map((feature, j) => (
                    <li key={j} className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <StripeCheckoutButton
                  text={plan.cta || 'Choose Plan'}
                  amount={plan.price?.replace('$', '') || '29.99'}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white py-3 rounded-lg font-semibold transition-colors"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageBuilderCanvas;