import { useState } from 'react';
import OpenAI from 'openai';

export function useAI() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  const generatePage = async (prompt, template) => {
    setLoading(true);
    setError(null);

    try {
      // Simulate AI generation for demo purposes
      // In production, you would call the OpenAI API here
      await new Promise(resolve => setTimeout(resolve, 2000));

      const mockGeneratedData = {
        components: [
          {
            id: 1,
            type: 'heading',
            name: 'Main Heading',
            content: { text: getHeadingFromPrompt(prompt), level: 1 },
            styles: {
              fontSize: 'text-5xl',
              fontWeight: 'font-extrabold',
              color: 'text-gray-900',
              textAlign: 'text-center',
              margin: 'mb-6'
            }
          },
          {
            id: 2,
            type: 'paragraph',
            name: 'Description',
            content: { text: getDescriptionFromPrompt(prompt) },
            styles: {
              fontSize: 'text-xl',
              color: 'text-gray-600',
              textAlign: 'text-center',
              margin: 'mb-8'
            }
          },
          {
            id: 3,
            type: 'button',
            name: 'CTA Button',
            content: { text: getCTAFromPrompt(prompt), url: '#' },
            styles: {
              bg: 'bg-blue-600 hover:bg-blue-700',
              text: 'text-white',
              padding: 'px-8 py-4',
              rounded: 'rounded-lg',
              display: 'inline-block'
            }
          },
          ...(template === 'startup' || template === 'landing' ? [
            {
              id: 4,
              type: 'payment',
              name: 'Payment Button',
              content: { text: 'Get Started', amount: '$29', description: 'Monthly subscription' },
            }
          ] : [])
        ],
        theme: 'default',
        meta: {
          title: getTitleFromPrompt(prompt),
          description: getDescriptionFromPrompt(prompt).substring(0, 150) + '...',
        }
      };

      // Uncomment this for actual AI generation:
      /*
      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: `You are an expert web designer and copywriter. Generate a complete landing page structure based on the user's prompt. Return a JSON object with components array, theme, and meta information.`
          },
          {
            role: "user",
            content: `Create a ${template} page for: ${prompt}`
          }
        ],
        temperature: 0.7,
      });

      const generatedData = JSON.parse(completion.choices[0].message.content);
      */

      return mockGeneratedData;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { generatePage, loading, error };
}

// Helper functions to extract content from prompt
function getHeadingFromPrompt(prompt) {
  const keywords = prompt.toLowerCase();
  if (keywords.includes('saas') || keywords.includes('software')) {
    return 'Transform Your Workflow Today';
  } else if (keywords.includes('portfolio')) {
    return 'Creative Portfolio';
  } else if (keywords.includes('event')) {
    return 'Join Our Amazing Event';
  } else if (keywords.includes('fitness') || keywords.includes('health')) {
    return 'Your Fitness Journey Starts Here';
  }
  return 'Welcome to Something Amazing';
}

function getDescriptionFromPrompt(prompt) {
  const keywords = prompt.toLowerCase();
  if (keywords.includes('saas') || keywords.includes('software')) {
    return 'Streamline your business processes with our cutting-edge solution. Join thousands of satisfied customers who have transformed their productivity.';
  } else if (keywords.includes('portfolio')) {
    return 'Discover my work, skills, and creative journey. I specialize in creating beautiful, functional designs that tell compelling stories.';
  } else if (keywords.includes('event')) {
    return 'Don\'t miss this incredible opportunity to connect, learn, and grow. Register now for an unforgettable experience.';
  }
  return 'Experience something extraordinary. Our platform is designed to exceed your expectations and deliver real results.';
}

function getCTAFromPrompt(prompt) {
  const keywords = prompt.toLowerCase();
  if (keywords.includes('saas') || keywords.includes('software')) {
    return 'Start Free Trial';
  } else if (keywords.includes('portfolio')) {
    return 'View My Work';
  } else if (keywords.includes('event')) {
    return 'Register Now';
  } else if (keywords.includes('fitness')) {
    return 'Start Your Journey';
  }
  return 'Get Started';
}

function getTitleFromPrompt(prompt) {
  const words = prompt.split(' ').slice(0, 5).join(' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}