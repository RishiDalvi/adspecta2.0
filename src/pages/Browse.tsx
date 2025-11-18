import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import {
  MapPin,
  Eye,
  TrendingUp,
  Star,
  Grid3x3,
  List,
  Filter,
} from "lucide-react";
import { puneAdSpaces } from "@/data/puneAdSpaces";

const Browse = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [priceRange, setPriceRange] = useState([0, 150000]);
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [durationFilter, setDurationFilter] = useState("all");
  const [sortBy, setSortBy] = useState("popularity");

  // Filter and sort logic
  const filteredSpaces = puneAdSpaces
    .filter((space) => {
      const matchesLocation = locationFilter
        ? space.location.toLowerCase().includes(locationFilter.toLowerCase())
        : true;
      const matchesType = typeFilter === "all" ? true : space.type === typeFilter;
      const matchesPrice =
        space.price >= priceRange[0] && space.price <= priceRange[1];
      return matchesLocation && matchesType && matchesPrice;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "reach":
          return parseInt(b.reach) - parseInt(a.reach);
        default:
          return b.rating - a.rating; // popularity
      }
    });

  const resetFilters = () => {
    setLocationFilter("");
    setTypeFilter("all");
    setPriceRange([0, 150000]);
    setDurationFilter("all");
    setSortBy("popularity");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-16">
        {/* Header */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-12">
          <div className="container mx-auto px-4 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Discover <span className="text-gradient">Ad Spaces</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Find the perfect location for your next campaign
              </p>
            </motion.div>
          </div>
        </section>

        <div className="container mx-auto px-4 lg:px-8 py-8">
          {/* Horizontal Filters */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Card className="glass-effect">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-heading text-xl font-semibold flex items-center gap-2">
                    <Filter size={20} />
                    Filters
                  </h2>
                  <Button variant="ghost" size="sm" onClick={resetFilters}>
                    Reset All
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input 
                      placeholder="Enter city or area..." 
                      value={locationFilter}
                      onChange={(e) => setLocationFilter(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Ad Space Type</Label>
                    <Select value={typeFilter} onValueChange={setTypeFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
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

                  <div className="space-y-2 lg:col-span-2">
                    <Label>Price Range (₹/month)</Label>
                    <div className="pt-2">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        min={0}
                        max={150000}
                        step={5000}
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-2">
                        <span>₹{priceRange[0].toLocaleString()}</span>
                        <span>₹{priceRange[1].toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Duration</Label>
                    <Select value={durationFilter} onValueChange={setDurationFilter}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Durations</SelectItem>
                        <SelectItem value="day">Daily</SelectItem>
                        <SelectItem value="week">Weekly</SelectItem>
                        <SelectItem value="month">Monthly</SelectItem>
                        <SelectItem value="quarter">Quarterly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Sort By</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="popularity">Popularity</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="rating">Rating</SelectItem>
                        <SelectItem value="reach">Estimated Reach</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredSpaces.length}</span> results in Pune
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="icon"
                onClick={() => setViewMode("grid")}
              >
                <Grid3x3 size={20} />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="icon"
                onClick={() => setViewMode("list")}
              >
                <List size={20} />
              </Button>
            </div>
          </div>

          {/* Space Cards */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className={
              viewMode === "grid"
                ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-6"
            }
          >
            {filteredSpaces.map((space, index) => (
              <motion.div
                key={space.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="glass-effect overflow-hidden hover:border-primary/50 transition-all duration-300 group cursor-pointer">
                  <div className={viewMode === "list" ? "flex" : ""}>
                    <div className={`relative ${viewMode === "list" ? "w-1/3" : "h-48"} overflow-hidden`}>
                      <img
                        src={space.image}
                        alt={space.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                      {space.verified && (
                        <Badge className="absolute top-4 right-4 bg-secondary/90 backdrop-blur">
                          Verified
                        </Badge>
                      )}
                      <Badge className="absolute bottom-4 left-4 bg-card/90 backdrop-blur">
                        {space.type}
                      </Badge>
                    </div>
                    <CardContent className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-heading text-xl font-semibold group-hover:text-primary transition-colors">
                          {space.title}
                        </h3>
                        <div className="flex items-center gap-1">
                          <Star className="text-yellow-500 fill-yellow-500" size={16} />
                          <span className="text-sm font-semibold">{space.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <MapPin size={16} />
                        <span className="text-sm">{space.location}</span>
                      </div>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Eye size={16} className="text-primary" />
                          <span>{space.reach}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <TrendingUp size={16} className="text-secondary" />
                          <span>High ROI</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-border/50">
                        <div>
                          <div className="text-2xl font-bold text-gradient">
                            ₹{space.price.toLocaleString()}
                          </div>
                          <div className="text-sm text-muted-foreground">per {space.duration}</div>
                        </div>
                        <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 glow-primary">
                          Book Now
                        </Button>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Browse;
