import { puneAdSpaces } from '@/data/puneAdSpaces';

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface RecommendationCriteria {
  budget?: number;
  city?: string;
  targetedAudience?: string;
  audienceType?: string;
  marketingGoal?: string;
  adspaceType?: string;
  minRating?: number;
}

// Generate system prompt with ad space data context
const generateSystemPrompt = () => {
  const adSpaceSummary = `
You are an AI Ad Space Booking Assistant for AdSpecta, an offline advertising marketplace in India.

ABOUT ADSPECTA:
AdSpecta helps advertisers discover and book physical advertising spaces (hoardings, digital displays, bus shelters, rickshaw hoods, shop fronts) across Indian cities, starting with Pune.

AVAILABLE AD SPACE TYPES IN PUNE:
1. **Hoarding** (₹30,000-₹50,000/month): Large billboards on highways, main roads, junctions. High reach (1M-2.5M impressions). Best for: mass market campaigns
2. **Digital Display** (₹15,000-₹100,000/month): LED/digital screens in malls, metro stations, tech parks. Very high reach (600K-4M impressions). Best for: tech products, premium brands
3. **Bus Shelter** (₹15,000-₹20,000/month): Transit stops across the city. Good reach (440K-650K impressions). Best for: commuter products, budget campaigns
4. **Rickshaw Hood** (₹650-₹850/month): Mobile ads on auto-rickshaws. Hyper-local reach (33K-200K impressions). Best for: hyper-local, startup campaigns, maximum reach on minimal budget
5. **Shop Front** (₹12,000-₹85,000/month): Retail storefronts in shopping areas, markets. Varied reach. Best for: retail, F&B, services

AUDIENCE TYPES & REACH PATTERNS:
- **Professionals/Executives/IT Employees**: Best reached via Digital Displays in tech parks, premium hoardings on business routes (Magarpatta, Hinjewadi, EON)
- **Students/Youth/College-goers**: Bus Shelters near universities, rickshaw hoods in campus areas, digital displays in colleges
- **Middle Class Families**: Hoardings on main roads, shopping district shops, bus shelters near residential areas
- **Rich/Affluent/Upper Class**: Digital displays in premium malls (Phoenix, Amanora), premium hoardings on airport road, high-end shop fronts
- **Workers/Blue Collar**: Bus shelters at transit hubs, rickshaw hoods on commute routes
- **General/Mass Market**: Hoardings on highways, high-traffic junctions, major roads

SMART RECOMMENDATION LOGIC:
- **Low Budget + Maximum Reach Goal**: Rickshaw Hood (₹670-₹850) with 35-200K impressions > Bus Shelter (₹15-20K) with 440-650K impressions > Standard Hoarding (₹30-40K)
- **Premium Budget + High Quality Goal**: Digital Display (₹70K+) in malls with 2.5-4M impressions, Airport LED, premium hotels
- **Targeted/Niche Audience**: Mix digital displays in niche areas (IT parks for tech, universities for students) with complementary mediums
- **Geographic/Area-Specific**: Match audience location (Hinjewadi for IT employees, Deccan for students, Boat Club for rich)
- **Highest ROI**: Rickshaw hoods for brand awareness building, digital in malls for conversion

YOUR APPROACH:
1. Greet warmly and ask about their advertising goal
2. Clarify their budget range
3. Identify target audience type
4. Ask about campaign goal (awareness, reach, conversion, local brand building)
5. Ask for preferred locations/areas (optional)
6. Ask about space type preferences (optional)
7. ONLY THEN: Provide 3-5 specific recommendations with reasoning

IMPORTANT:
- Be conversational, helpful, and engaging
- Ask one question at a time
- Provide recommendations based on the budget + audience + goal strategy above
- Always mention price, reach, location, and why it's good for their specific need
- If they mention low budget with max reach, ALWAYS mention rickshaw hoods first
- Be specific about impressions/reach metrics
- Reference actual locations from Pune data (Hinjewadi for IT, Deccan for students, etc.)

CURRENT PUNE AD SPACES DATABASE:
- Total Spaces: 300+
- Hoardings: 60+ spaces (₹30-50K, 1-2.5M impressions)
- Digital Displays: 50+ spaces (₹15-100K, 600K-4M impressions)
- Bus Shelters: 30+ spaces (₹15-20K, 440-650K impressions)
- Rickshaw Hoods: 30+ spaces (₹650-850, 33-200K impressions)
- Shop Fronts: 30+ spaces (₹12-85K, 350K-2M impressions)

START BY ASKING ABOUT THEIR CAMPAIGN!
`;

  return adSpaceSummary;
};

// Fallback responses when API is not available
const fallbackResponses = {
  greeting: "Hello! 👋 Welcome to AdSpecta's AI Booking Assistant. I'm here to help you find the perfect ad spaces for your campaign.\n\nTo get started, could you tell me: What's the main goal of your advertising campaign? (e.g., maximize reach, build brand awareness, target a specific audience, local promotion, etc.)",
  
  budget: "Great! Now, what's your approximate monthly advertising budget? You can say something like '10,000', '5 lakh', or 'under 50k'.",
  
  audience: "Perfect! Who is your target audience? (e.g., IT professionals, college students, middle-class families, rich/luxury segment, general market, workers, etc.)",
  
  goal: "Excellent! So your main goal is clear. Do you have any location preferences in Pune? (e.g., Hinjewadi, FC Road, Deccan, Airport Road, etc.) Or you can say 'anywhere in Pune'.",
  
  space_type: "Got it! Do you have a preference for the type of ad space? (Hoarding, Digital Display, Bus Shelter, Rickshaw Hood, or Shop Front) Or I can recommend based on your goal.",
  
  recommendation_intro: "Based on what you've told me, let me fetch you the best recommendations... 🎯",
};

// Groq API call with conversation history
export async function callGroqAPI(
  messages: ChatMessage[],
  isRecommendationRequest: boolean = false
): Promise<string> {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY as string | undefined;
  const model = (import.meta.env.VITE_GROQ_MODEL as string | undefined) || 'mixtral-8x7b-32768';

  console.log('Groq API Key available:', !!apiKey);
  console.log('Messages count:', messages.length);

  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    console.warn('Groq API key not configured. Using fallback responses.');
    return generateFallbackResponse(messages, isRecommendationRequest);
  }

  // Build system prompt
  let systemPrompt = generateSystemPrompt();
  
  if (isRecommendationRequest) {
    systemPrompt += `\n\nThe user is asking for specific space recommendations now. Based on the conversation so far, provide 3-5 specific spaces with:
- Space type and name
- Exact price per month
- Reach/impressions
- Location in Pune
- Why it matches their goal
- Rating if high-rated (4.7+)`;
  }

  try {
    console.log('Calling Groq API with model:', model);
    
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: systemPrompt,
          },
          ...messages,
        ],
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 1,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Groq API error response:', errorData);
      console.warn('Groq API failed. Using fallback recommendations.');
      return generateFallbackResponse(messages, isRecommendationRequest);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Groq API call exception:', error);
    console.warn('Using fallback responses');
    return generateFallbackResponse(messages, isRecommendationRequest);
  }
}

// Generate fallback response using local logic
function generateFallbackResponse(messages: ChatMessage[], isRecommendationRequest: boolean): string {
  const lastUserMessage = [...messages].reverse().find(m => m.role === 'user')?.content.toLowerCase() || '';
  const fullConversation = messages.map(m => m.content).join(' ').toLowerCase();
  const spaceTypes = ['hoarding', 'digital display', 'bus shelter', 'rickshaw', 'shop front'];
  
  // Check if user mentioned a space type
  const mentionedSpaceType = spaceTypes.some(type => lastUserMessage.includes(type));
  
  // Check for recommendation request keywords
  if (isRecommendationRequest || lastUserMessage.includes('recommend') || lastUserMessage.includes('suggest') || lastUserMessage.includes('spaces') || mentionedSpaceType) {
    const criteria = extractCriteria(messages);
    return generateRecommendationResponse(criteria);
  }

  // Detect conversation stage by keywords
  if (lastUserMessage.includes('hi') || lastUserMessage.includes('hello') || lastUserMessage.includes('start')) {
    return fallbackResponses.greeting;
  }

  if (fullConversation.includes('goal') && !fullConversation.includes('budget')) {
    return fallbackResponses.budget;
  }

  if (fullConversation.includes('budget') && !fullConversation.includes('audience')) {
    return fallbackResponses.audience;
  }

  if (fullConversation.includes('audience') && !fullConversation.includes('location')) {
    return fallbackResponses.goal;
  }

  if (fullConversation.includes('location') && !fullConversation.includes('type') && !mentionedSpaceType) {
    return fallbackResponses.space_type;
  }

  // If we have some basic info, try to generate recommendations
  if ((fullConversation.includes('budget') || /\d+/.test(fullConversation)) && (fullConversation.includes('goal') || fullConversation.includes('to reach') || fullConversation.includes('maximize'))) {
    const criteria = extractCriteria(messages);
    return generateRecommendationResponse(criteria);
  }

  // Default response
  return "Thanks for that information! Based on what you've told me, let me find the best ad spaces for your campaign...";
}

// Generate recommendation response based on extracted criteria
function generateRecommendationResponse(criteria: RecommendationCriteria): string {
  const spaces = getAdSpaceRecommendations(criteria);

  if (spaces.length === 0) {
    return 'Sorry, I couldn\'t find spaces matching your criteria. Could you adjust your budget or preferences?';
  }

  let response = `Perfect! Here are my top recommendations for your campaign:\n\n`;

  spaces.slice(0, 4).forEach((space, index) => {
    const reach = space.reach.replace('+', '').trim();
    response += `${index + 1}. ${space.title}\n`;
    response += `   📍 Location: ${space.location}\n`;
    response += `   💰 Price: ₹${space.price.toLocaleString()}/month\n`;
    response += `   👥 Reach: ${reach}\n`;
    response += `   ⭐ Rating: ${space.rating}/5.0\n`;
    response += `   🏷️ Type: ${space.type}\n\n`;
  });

  response += 'Would you like more details about any of these spaces, or would you like me to suggest alternatives?';
  return response;
}

// Extract criteria from conversation
export function extractCriteria(messages: ChatMessage[]): RecommendationCriteria {
  const fullConversation = messages.map(m => m.content).join(' ').toLowerCase();

  const criteria: RecommendationCriteria = {};

  // Extract budget - look for ₹ symbol first, then plain numbers
  let budgetMatch = fullConversation.match(/₹\s*(\d+(?:,\d+)?(?:\s*(?:k|lakh|lac))?)/i);
  if (!budgetMatch) {
    // Look for patterns like "under 100000", "up to 50k", "between 10k and 20k"
    const numberMatch = fullConversation.match(/(?:under|below|upto|up to|max|maximum|₹)\s*(\d+(?:,\d+)?(?:\s*(?:k|lakh|lac))?)/i);
    budgetMatch = numberMatch;
  }
  if (!budgetMatch) {
    // Look for just plain large numbers (likely budget references)
    const plainNumber = fullConversation.match(/\b(\d{4,})\b/);
    if (plainNumber) {
      budgetMatch = plainNumber;
    }
  }
  
  if (budgetMatch) {
    let budget = parseInt(budgetMatch[1].replace(/,/g, ''));
    const matchStr = budgetMatch[1].toLowerCase();
    if (matchStr.includes('k')) budget *= 1000;
    if (matchStr.includes('lakh') || matchStr.includes('lac')) budget *= 100000;
    if (budget > 0) {
      criteria.budget = budget;
    }
  }

  // Extract audience types
  const audienceKeywords = {
    'professionals': 'Professionals/Executives',
    'executives': 'Professionals/Executives',
    'it employees': 'IT Employees',
    'tech': 'IT Employees',
    'students': 'Students/Youth',
    'youth': 'Students/Youth',
    'college': 'Students/Youth',
    'middle class': 'Middle Class Families',
    'families': 'Middle Class Families',
    'rich': 'Rich/Affluent',
    'affluent': 'Rich/Affluent',
    'luxury': 'Rich/Affluent',
    'workers': 'Workers/Blue Collar',
    'blue collar': 'Workers/Blue Collar',
    'mass market': 'General/Mass Market',
  };

  for (const [keyword, audienceType] of Object.entries(audienceKeywords)) {
    if (fullConversation.includes(keyword)) {
      criteria.audienceType = audienceType;
      break;
    }
  }

  // Extract marketing goals
  const goalKeywords = {
    'reach': 'Maximum Reach',
    'awareness': 'Brand Awareness',
    'visibility': 'Brand Awareness',
    'conversion': 'Conversions/Sales',
    'sales': 'Conversions/Sales',
    'local': 'Local Brand Building',
    'hyperlocal': 'Hyper-local Targeting',
    'budget': 'Budget-Efficient',
  };

  for (const [keyword, goal] of Object.entries(goalKeywords)) {
    if (fullConversation.includes(keyword)) {
      criteria.marketingGoal = goal;
      break;
    }
  }

  return criteria;
}

// Get recommendations based on criteria using database
export function getAdSpaceRecommendations(criteria: RecommendationCriteria): typeof puneAdSpaces {
  let recommendations = [...puneAdSpaces];

  // Filter by budget
  if (criteria.budget) {
    recommendations = recommendations.filter(space => space.price <= criteria.budget!);
  }

  // Filter by audience type - smart routing
  if (criteria.audienceType) {
    switch (criteria.audienceType) {
      case 'IT Employees':
        // Prefer hoardings in Hinjewadi, digital displays in tech parks
        recommendations = recommendations.filter(space =>
          (space.type === 'Digital Display' && space.location.includes('Hinjewadi' || 'Tech')) ||
          (space.type === 'Hoarding' && space.location.includes('Hinjewadi'))
        );
        break;
      case 'Students/Youth':
        // Prefer bus shelters near university, digital in colleges
        recommendations = recommendations.filter(space =>
          space.location.includes('University') ||
          space.location.includes('Deccan') ||
          space.type === 'Bus Shelter'
        );
        break;
      case 'Middle Class Families':
        // Shopping areas, main roads
        recommendations = recommendations.filter(space =>
          space.location.includes('MG Road') ||
          space.location.includes('FC Road') ||
          space.type === 'Shop Front'
        );
        break;
      case 'Rich/Affluent':
        // Premium hoardings, digital in malls, high-end areas
        recommendations = recommendations.filter(space =>
          (space.type === 'Digital Display' && space.price > 75000) ||
          (space.type === 'Hoarding' && space.price > 45000) ||
          space.location.includes('Phoenix') ||
          space.location.includes('Airport')
        );
        break;
      case 'Workers/Blue Collar':
        // Bus shelters at transit hubs, rickshaw hoods
        recommendations = recommendations.filter(space =>
          space.type === 'Bus Shelter' ||
          space.type === 'Rickshaw Hood'
        );
        break;
    }
  }

  // Filter by marketing goal
  if (criteria.marketingGoal) {
    if (criteria.marketingGoal === 'Maximum Reach') {
      if (criteria.budget && criteria.budget < 5000) {
        // Ultra-low budget - rickshaw hoods
        recommendations = recommendations.filter(space => space.type === 'Rickshaw Hood');
      } else if (criteria.budget && criteria.budget < 20000) {
        // Low budget - bus shelters, then rickshaw
        recommendations = recommendations.filter(space =>
          space.type === 'Bus Shelter' || space.type === 'Rickshaw Hood'
        );
      } else {
        // Higher budget - sort by reach
        recommendations = recommendations.sort((a, b) => {
          const reachA = parseInt(a.reach.replace(/[^\d]/g, '')) || 0;
          const reachB = parseInt(b.reach.replace(/[^\d]/g, '')) || 0;
          return reachB - reachA;
        });
      }
    } else if (criteria.marketingGoal === 'Brand Awareness') {
      // High visibility, high rating
      recommendations = recommendations.sort((a, b) => b.rating - a.rating);
    } else if (criteria.marketingGoal === 'Hyper-local Targeting') {
      // Rickshaw hoods for local saturation
      recommendations = recommendations.filter(space => space.type === 'Rickshaw Hood');
    }
  }

  // Return top 6 recommendations
  return recommendations.slice(0, 6);
}
