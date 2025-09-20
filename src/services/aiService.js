import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generatePageContent = async (prompt, type = 'landing') => {
  try {
    const systemPrompt = `You are an expert web developer and copywriter. Generate a complete ${type} page based on the user's prompt. 

Return a JSON object with this structure:
{
  "title": "Page title",
  "description": "Meta description",
  "hero": {
    "headline": "Main headline",
    "subheadline": "Supporting text",
    "cta": "Call to action text"
  },
  "sections": [
    {
      "type": "features|testimonials|pricing|cta",
      "title": "Section title",
      "content": "Section content or array of items"
    }
  ],
  "seo": {
    "keywords": ["keyword1", "keyword2"],
    "metaTitle": "SEO title",
    "metaDescription": "SEO description"
  }
}

Make it engaging, professional, and conversion-focused.`;

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 2000
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content);
  } catch (error) {
    console.error('AI generation error:', error);
    // Return mock data for demo
    return {
      title: "Your Amazing Product",
      description: "Transform your business with our innovative solution",
      hero: {
        headline: "Build Something Amazing",
        subheadline: "The easiest way to create professional landing pages and web apps with AI assistance.",
        cta: "Get Started Free"
      },
      sections: [
        {
          type: "features",
          title: "Key Features",
          content: [
            { title: "AI-Powered", description: "Generate content with artificial intelligence" },
            { title: "Drag & Drop", description: "Visual editor for easy customization" },
            { title: "Analytics", description: "Track performance and optimize" }
          ]
        },
        {
          type: "cta",
          title: "Ready to Get Started?",
          content: "Join thousands of creators building amazing web experiences."
        }
      ],
      seo: {
        keywords: ["landing page", "web builder", "AI"],
        metaTitle: "Your Amazing Product - Build Something Amazing",
        metaDescription: "Transform your business with our innovative solution"
      }
    };
  }
};

export const optimizeContent = async (content, goal) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert conversion optimizer. Optimize the given content for: ${goal}. Return improved version in the same JSON format.`
        },
        {
          role: 'user',
          content: JSON.stringify(content)
        }
      ],
      temperature: 0.5,
      max_tokens: 1500
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Content optimization error:', error);
    return content; // Return original if optimization fails
  }
};