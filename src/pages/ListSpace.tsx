import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { z } from "zod";

const listingSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  category: z.string().min(1, "Category is required"),
  type: z.string().min(1, "Type is required"),
  city: z.string().trim().min(1, "City is required").max(100, "City must be less than 100 characters"),
  area: z.string().trim().min(1, "Area is required").max(200, "Area must be less than 200 characters"),
  dimensions: z.string().max(100, "Dimensions must be less than 100 characters").optional(),
  tier: z.string().max(50, "Tier must be less than 50 characters").optional(),
  visibility_rating: z.number().min(1, "Rating must be at least 1").max(5, "Rating must be at most 5"),
  traffic_estimate: z.string().max(200, "Traffic estimate must be less than 200 characters").optional(),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, "Price must be a positive number"),
  price_unit: z.enum(["month", "day", "km"]),
  vehicle_type: z.string().max(100, "Vehicle type must be less than 100 characters").optional(),
  route: z.string().max(300, "Route must be less than 300 characters").optional(),
  available_time_slots: z.string().max(200, "Time slots must be less than 200 characters").optional(),
  booking_min_days: z.string().refine((val) => val === "" || (!isNaN(parseInt(val)) && parseInt(val) > 0), "Minimum days must be a positive number").optional(),
});

const categoryTypes: Record<string, string[]> = {
  "Hoardings": ["Static Billboard", "Digital Billboard", "Bridge Panel", "Rooftop Billboard"],
  "Digital Displays": ["LED Screen", "Video Wall", "Interactive Kiosk", "Projection Display"],
  "Rickshaw Hood": ["Auto Rickshaw", "E-Rickshaw"],
  "Shop Fronts": ["Window Display", "Storefront Banner", "Entrance Panel"],
  "Bus Shelters": ["Standard Shelter", "Premium Shelter", "Smart Shelter"],
};

const ListSpace = () => {
  const { user, userRole } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/provider-auth");
      return;
    }
    if (userRole && userRole !== "provider") {
      toast.error("Only providers can list ad spaces");
      navigate("/");
    }
  }, [user, userRole, navigate]);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    type: "",
    city: "",
    area: "",
    dimensions: "",
    tier: "",
    visibility_rating: 3,
    traffic_estimate: "",
    price: "",
    price_unit: "month",
    vehicle_type: "",
    route: "",
    available_time_slots: "",
    booking_min_days: "",
  });

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Validate input data
      const validatedData = listingSchema.parse(formData);

      const { error } = await supabase.from("ad_spaces").insert({
        provider_id: user?.id,
        title: validatedData.title,
        category: validatedData.category,
        type: validatedData.type,
        city: validatedData.city,
        area: validatedData.area,
        dimensions: validatedData.dimensions || null,
        tier: validatedData.tier || null,
        visibility_rating: validatedData.visibility_rating,
        traffic_estimate: validatedData.traffic_estimate || null,
        price: parseFloat(validatedData.price),
        price_unit: validatedData.price_unit,
        vehicle_type: validatedData.vehicle_type || null,
        route: validatedData.route || null,
        available_time_slots: validatedData.available_time_slots || null,
        booking_min_days: validatedData.booking_min_days ? parseInt(validatedData.booking_min_days) : null,
        status: "published",
        is_available: true,
      });

      if (error) throw error;

      toast.success("Ad space listed successfully!");
      navigate("/dashboard/provider");
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        const firstError = error.errors[0];
        toast.error(firstError.message);
      } else {
        toast.error(error.message || "Failed to create listing");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" onClick={() => step === 1 ? navigate("/dashboard/provider") : setStep(step - 1)} className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {step === 1 ? "Back to Dashboard" : "Previous Step"}
        </Button>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle className="text-2xl font-heading">List Your Ad Space</CardTitle>
            <CardDescription>Step {step} of 3</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g., JM Road Premium Hoarding"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => {
                      setFormData({ ...formData, category: value, type: "" });
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hoardings">Hoardings</SelectItem>
                      <SelectItem value="Digital Displays">Digital Displays</SelectItem>
                      <SelectItem value="Rickshaw Hood">Rickshaw Hood</SelectItem>
                      <SelectItem value="Shop Fronts">Shop Fronts</SelectItem>
                      <SelectItem value="Bus Shelters">Bus Shelters</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="type">Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) =>
                      setFormData({ ...formData, type: value })
                    }
                    disabled={!formData.category}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={formData.category ? "Select type" : "Select category first"} />
                    </SelectTrigger>
                    <SelectContent>
                      {formData.category && categoryTypes[formData.category]?.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="e.g., Pune"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="area">Area</Label>
                    <Input
                      id="area"
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      placeholder="e.g., JM Road"
                      required
                    />
                  </div>
                </div>

                <Button onClick={() => setStep(2)} className="w-full">
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="dimensions">Dimensions</Label>
                  <Input
                    id="dimensions"
                    value={formData.dimensions}
                    onChange={(e) => setFormData({ ...formData, dimensions: e.target.value })}
                    placeholder="e.g., 20x10 ft"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tier">Tier</Label>
                  <Select value={formData.tier} onValueChange={(v) => setFormData({ ...formData, tier: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tier" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="premium">Premium</SelectItem>
                      <SelectItem value="standard">Standard</SelectItem>
                      <SelectItem value="economy">Economy</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="visibility">Visibility Rating (1-5)</Label>
                  <Input
                    id="visibility"
                    type="number"
                    min="1"
                    max="5"
                    value={formData.visibility_rating}
                    onChange={(e) => setFormData({ ...formData, visibility_rating: parseInt(e.target.value) })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="traffic">Traffic Estimate</Label>
                  <Input
                    id="traffic"
                    value={formData.traffic_estimate}
                    onChange={(e) => setFormData({ ...formData, traffic_estimate: e.target.value })}
                    placeholder="e.g., 50,000 daily"
                  />
                </div>

                {formData.category === "moveable" && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="vehicle">Vehicle Type</Label>
                      <Input
                        id="vehicle"
                        value={formData.vehicle_type}
                        onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
                        placeholder="e.g., Auto Rickshaw, Bus"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="route">Route</Label>
                      <Input
                        id="route"
                        value={formData.route}
                        onChange={(e) => setFormData({ ...formData, route: e.target.value })}
                        placeholder="e.g., Shivaji Nagar - Kothrud"
                      />
                    </div>
                  </>
                )}

                <Button onClick={() => setStep(3)} className="w-full">
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </>
            )}

            {step === 3 && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (₹)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="e.g., 12000"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="price_unit">Price Unit</Label>
                    <Select value={formData.price_unit} onValueChange={(v) => setFormData({ ...formData, price_unit: v })}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="month">Per Month</SelectItem>
                        <SelectItem value="day">Per Day</SelectItem>
                        <SelectItem value="week">Per Week</SelectItem>
                        <SelectItem value="km">Per KM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="p-4 border border-border rounded-lg bg-muted/30">
                  <h3 className="font-semibold mb-2">Preview</h3>
                  <p className="text-sm mb-1"><strong>{formData.title}</strong></p>
                  <p className="text-sm text-muted-foreground">
                    {formData.type} • {formData.area}, {formData.city}
                  </p>
                  <p className="text-lg font-bold text-primary mt-2">
                    ₹{formData.price ? parseFloat(formData.price).toLocaleString() : "0"} / {formData.price_unit}
                  </p>
                </div>

                <Button onClick={handleSubmit} className="w-full" disabled={loading}>
                  {loading ? "Creating Listing..." : "Publish Listing"}
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ListSpace;
