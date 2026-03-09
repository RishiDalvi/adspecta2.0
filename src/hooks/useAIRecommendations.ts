import { useMemo } from 'react';
import { AdSpace } from '@/data/puneAdSpaces';

export interface RecommendationPreferences {
  maxBudget: number;
  preferredType?: string;
  preferredLocation?: string;
  prioritize?: 'reach' | 'rating' | 'budget-friendly' | 'premium';
  targetAudience?: string;
}

interface ScoredSpace extends AdSpace {
  recommendationScore: number;
  reasons: string[];
}

export const useAIRecommendations = (
  spaces: AdSpace[],
  preferences?: RecommendationPreferences
) => {
  return useMemo(() => {
    if (!preferences) {
      // Default behavior: return top spaces by rating
      return spaces
        .map(space => ({
          ...space,
          recommendationScore: space.rating * 20,
          reasons: ['High rated space']
        }))
        .sort((a, b) => b.recommendationScore - a.recommendationScore)
        .slice(0, 6);
    }

    const scoredSpaces: ScoredSpace[] = spaces.map(space => {
      let score = 0;
      const reasons: string[] = [];

      // 1. Budget Alignment (weight: 25 points)
      const budgetFit = preferences.maxBudget - space.price;
      if (budgetFit >= 0) {
        // Space within budget
        const budgetScore = (1 - space.price / preferences.maxBudget) * 25;
        score += Math.max(0, budgetScore);
        reasons.push(`Budget efficient (₹${space.price}/month)`);
      } else {
        // Space exceeds budget - penalize heavily
        score -= 50;
      }

      // 2. Reach-to-Price Ratio (weight: 25 points)
      const reachNumber = parseInt(space.reach.replace(/[^\d]/g, '')) || 0;
      const reachPerRupee = reachNumber / space.price;
      const maxReachPerRupee = Math.max(...spaces.map(s => 
        (parseInt(s.reach.replace(/[^\d]/g, '')) || 0) / s.price
      ));
      
      const valueScore = (reachPerRupee / maxReachPerRupee) * 25;
      score += valueScore;
      if (valueScore > 15) {
        reasons.push('Excellent reach-to-price ratio');
      }

      // 3. Rating & Verification (weight: 20 points)
      const ratingScore = (space.rating / 5) * 20;
      score += ratingScore;
      if (space.rating >= 4.8) {
        reasons.push('Highly rated by other advertisers');
      }
      if (space.verified) {
        score += 5;
        reasons.push('Verified space');
      }

      // 4. Type Preference (weight: 15 points)
      if (preferences.preferredType && preferences.preferredType !== 'all') {
        if (space.type === preferences.preferredType) {
          score += 15;
          reasons.push(`Matches preferred type: ${preferences.preferredType}`);
        }
      }

      // 5. Location Preference (weight: 10 points)
      if (preferences.preferredLocation) {
        if (space.location.toLowerCase().includes(preferences.preferredLocation.toLowerCase())) {
          score += 10;
          reasons.push(`Located in preferred area: ${preferences.preferredLocation}`);
        }
      }

      // 6. Reach (weight: 10 points)
      const reachScore = (reachNumber / 4000000) * 10; // Normalize to max reach in dataset
      score += Math.min(10, reachScore);
      if (reachNumber > 2500000) {
        reasons.push(`High reach: ${space.reach}`);
      }

      // 7. Prioritization Bonus
      if (preferences.prioritize) {
        switch (preferences.prioritize) {
          case 'reach':
            score += (reachScore / 10) * 5;
            break;
          case 'rating':
            if (space.rating >= 4.5) score += 10;
            break;
          case 'budget-friendly':
            if (space.price < preferences.maxBudget * 0.6) score += 10;
            break;
          case 'premium':
            if (space.rating >= 4.7 && space.reach.includes('2.5M') || space.reach.includes('3M') || space.reach.includes('4M')) {
              score += 15;
            }
            break;
        }
      }

      return {
        ...space,
        recommendationScore: score,
        reasons: reasons.slice(0, 3) // Limit to top 3 reasons
      };
    });

    // Filter out spaces over budget (unless there are very few options)
    const withinBudget = scoredSpaces.filter(s => s.price <= preferences.maxBudget);
    const candidates = withinBudget.length > 0 ? withinBudget : scoredSpaces;

    // Sort by score and return top 6 recommendations
    return candidates
      .sort((a, b) => b.recommendationScore - a.recommendationScore)
      .slice(0, 6);
  }, [spaces, preferences]);
};

// Utility function to auto-detect preferences from user input
export const detectUserPreferences = (
  userBudget?: number,
  userInput?: string
): RecommendationPreferences | undefined => {
  if (!userBudget && !userInput) return undefined;

  const preferences: RecommendationPreferences = {
    maxBudget: userBudget || 50000,
  };

  if (userInput) {
    const input = userInput.toLowerCase();
    
    // Detect space type
    if (input.includes('billboard') || input.includes('hoarding')) {
      preferences.preferredType = 'Hoarding';
    } else if (input.includes('digital')) {
      preferences.preferredType = 'Digital Display';
    } else if (input.includes('bus')) {
      preferences.preferredType = 'Bus Shelter';
    } else if (input.includes('rickshaw')) {
      preferences.preferredType = 'Rickshaw Hood';
    } else if (input.includes('shop')) {
      preferences.preferredType = 'Shop Front';
    }

    // Detect priority
    if (input.includes('reach') || input.includes('impression')) {
      preferences.prioritize = 'reach';
    } else if (input.includes('budget') || input.includes('cheap') || input.includes('affordable')) {
      preferences.prioritize = 'budget-friendly';
    } else if (input.includes('premium') || input.includes('high quality')) {
      preferences.prioritize = 'premium';
    } else if (input.includes('rating') || input.includes('best')) {
      preferences.prioritize = 'rating';
    }
  }

  return preferences;
};
