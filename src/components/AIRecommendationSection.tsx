import { useState } from "react";
import { motion } from "framer-motion";
import { useAIRecommendations, RecommendationPreferences } from "@/hooks/useAIRecommendations";
import { AdSpace } from "@/data/puneAdSpaces";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  Sparkles,
  Eye,
  Star,
  MapPin,
  TrendingUp,
  ChevronRight,
  ZapOff,
} from "lucide-react";

interface AIRecommendationSectionProps {
  spaces: AdSpace[];
  onSelectRecommendation?: (space: AdSpace) => void;
  isExpanded?: boolean;
}

export const AIRecommendationSection = ({
  spaces,
  onSelectRecommendation,
  isExpanded = true,
}: AIRecommendationSectionProps) => {
  const [showAssistant, setShowAssistant] = useState(!isExpanded);
  const [budget, setBudget] = useState(50000);
  const [spaceType, setSpaceType] = useState("all");
  const [location, setLocation] = useState("");
  const [priority, setPriority] = useState<"reach" | "rating" | "budget-friendly" | "premium">("reach");

  const preferences: RecommendationPreferences = {
    maxBudget: budget,
    preferredType: spaceType === "all" ? undefined : spaceType,
    preferredLocation: location || undefined,
    prioritize: priority,
  };

  const recommendations = useAIRecommendations(spaces, preferences);

  return (
    <div className="space-y-6 mb-12">
      {/* AI Assistant Button & Toggle */}
      {!showAssistant && (
        <motion.button
          onClick={() => setShowAssistant(true)}
          className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20 hover:from-primary/30 hover:to-secondary/30 border border-primary/30 flex items-center justify-center gap-2 transition-all duration-300 group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Sparkles size={20} className="text-primary group-hover:animate-spin" />
          <span className="font-semibold">AI Booking Assistant</span>
          <span className="text-xs text-muted-foreground ml-auto">Get personalized recommendations</span>
        </motion.button>
      )}

      {/* AI Assistant Panel */}
      <motion.div
        initial={showAssistant ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
        animate={showAssistant ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        {showAssistant && (
          <Card className="glass-effect border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Sparkles className="text-primary" size={24} />
                  AI Booking Assistant
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAssistant(false)}
                >
                  <ZapOff size={16} />
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mb-6">
                Tell us your requirements and let our AI find the perfect ad spaces for your campaign.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Budget Input */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Your Budget / Month</Label>
                  <div className="space-y-2">
                    <Slider
                      value={[budget]}
                      onValueChange={(value) => setBudget(value[0])}
                      min={8000}
                      max={150000}
                      step={5000}
                      className="w-full"
                    />
                    <div className="text-sm font-semibold text-primary">
                      ₹{budget.toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Space Type */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Space Type</Label>
                  <Select value={spaceType} onValueChange={setSpaceType}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="Hoarding">Hoarding</SelectItem>
                      <SelectItem value="Digital Display">Digital Display</SelectItem>
                      <SelectItem value="Bus Shelter">Bus Shelter</SelectItem>
                      <SelectItem value="Rickshaw Hood">Rickshaw Hood</SelectItem>
                      <SelectItem value="Shop Front">Shop Front</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Preferred Location</Label>
                  <Input
                    placeholder="e.g., Hinjewadi, FC Road..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="bg-background/50"
                  />
                </div>

                {/* Priority */}
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Prioritize By</Label>
                  <Select value={priority} onValueChange={(val) => setPriority(val as any)}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="reach">Maximum Reach</SelectItem>
                      <SelectItem value="rating">Best Rating</SelectItem>
                      <SelectItem value="budget-friendly">Budget Friendly</SelectItem>
                      <SelectItem value="premium">Premium Quality</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <p className="text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">💡 Tip:</span> Adjust your budget and preferences above to see how our AI recommends the best spaces for your campaign.
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </motion.div>

      {/* Recommendations Header */}
      {recommendations.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="text-primary" size={28} />
              AI Recommended for You
            </h2>
            <Badge variant="secondary" className="bg-primary/20">
              Top Picks
            </Badge>
          </div>
          <p className="text-muted-foreground mb-6">
            {recommendations.length} spaces match your criteria perfectly
          </p>
        </motion.div>
      )}

      {/* Recommendation Cards Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, staggerChildren: 0.1 }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {recommendations.map((space, index) => (
          <motion.div
            key={space.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -5 }}
          >
            <Card className="glass-effect overflow-hidden hover:border-primary/50 transition-all duration-300 group cursor-pointer relative">
              {/* AI Recommended Badge */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />

              <div className="relative h-48 overflow-hidden">
                <img
                  src={space.image}
                  alt={space.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                {/* Recommendation Score Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  <Sparkles size={14} />
                  {Math.round(space.recommendationScore)}% Match
                </div>

                {space.verified && (
                  <Badge className="absolute top-4 right-4 bg-secondary/90 backdrop-blur">
                    Verified
                  </Badge>
                )}
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                  {space.title}
                </h3>

                {/* AI Recommendation Reasons */}
                <div className="mb-4 space-y-1">
                  {space.reasons.map((reason, idx) => (
                    <div
                      key={idx}
                      className="text-xs text-secondary-foreground bg-secondary/20 px-2 py-1 rounded inline-block mr-2 mb-2"
                    >
                      ✓ {reason}
                    </div>
                  ))}
                </div>

                {/* Location */}
                <div className="flex items-start gap-2 mb-3 text-sm text-muted-foreground">
                  <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-1">{space.location}</span>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b border-border">
                  {/* Reach */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
                      <Eye size={14} />
                      Reach
                    </div>
                    <div className="text-sm font-semibold">{space.reach.split("+")[0]}</div>
                    <div className="text-xs text-muted-foreground">impressions</div>
                  </div>

                  {/* Rating */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground mb-1">
                      <Star size={14} fill="currentColor" />
                      Rating
                    </div>
                    <div className="text-sm font-semibold">{space.rating}</div>
                    <div className="text-xs text-muted-foreground">/5.0</div>
                  </div>

                  {/* Type */}
                  <div className="text-center">
                    <div className="text-xs text-muted-foreground mb-1">Type</div>
                    <Badge variant="outline" className="text-xs">
                      {space.type}
                    </Badge>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">Monthly Rate</div>
                    <div className="text-xl font-bold text-primary">
                      ₹{space.price.toLocaleString()}
                    </div>
                  </div>
                  <Button
                    onClick={() => onSelectRecommendation?.(space)}
                    className="group"
                  >
                    View Details
                    <ChevronRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {recommendations.length === 0 && showAssistant && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12"
        >
          <div className="text-muted-foreground">
            <p className="text-lg font-semibold mb-2">No spaces match your criteria</p>
            <p className="text-sm mb-4">Try adjusting your budget or preferences to see recommendations</p>
          </div>
        </motion.div>
      )}

      {/* Divider */}
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">All Available Spaces</span>
        <div className="flex-1 h-px bg-border" />
      </div>
    </div>
  );
};
