import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";

interface AdSpace {
  id: string;
  title: string;
  type: string;
  category: string;
  area: string;
  city: string;
  price: number;
  price_unit: string;
  is_available: boolean;
  status: string;
}

const ProviderDashboard = () => {
  const { user, userRole, signOut } = useAuth();
  const navigate = useNavigate();
  const [adSpaces, setAdSpaces] = useState<AdSpace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/provider-auth");
      return;
    }
    if (userRole && userRole !== "provider") {
      toast.error("Access denied. Provider account required.");
      navigate("/");
      return;
    }
    if (userRole === "provider") {
      fetchAdSpaces();
    }
  }, [user, userRole, navigate]);

  const fetchAdSpaces = async () => {
    try {
      const { data, error } = await supabase
        .from("ad_spaces")
        .select("*")
        .eq("provider_id", user?.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setAdSpaces(data || []);
    } catch (error: any) {
      toast.error("Failed to load ad spaces");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return;

    try {
      const { error } = await supabase
        .from("ad_spaces")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      toast.success("Listing deleted successfully");
      fetchAdSpaces();
    } catch (error: any) {
      toast.error("Failed to delete listing");
      console.error(error);
    }
  };

  const toggleAvailability = async (id: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from("ad_spaces")
        .update({ is_available: !currentStatus })
        .eq("id", id);

      if (error) throw error;
      
      toast.success("Availability updated");
      fetchAdSpaces();
    } catch (error: any) {
      toast.error("Failed to update availability");
      console.error(error);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-heading font-bold">Provider Dashboard</h1>
          <div className="flex gap-2">
            <Button onClick={() => navigate("/list-space")} className="gap-2">
              <Plus className="h-4 w-4" />
              List New Space
            </Button>
            <Button variant="outline" onClick={signOut}>Sign Out</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle>Total Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{adSpaces.length}</div>
            </CardContent>
          </Card>
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle>Active</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {adSpaces.filter(s => s.is_available).length}
              </div>
            </CardContent>
          </Card>
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle>Published</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">
                {adSpaces.filter(s => s.status === 'published').length}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="glass-effect">
          <CardHeader>
            <CardTitle>Your Ad Spaces</CardTitle>
            <CardDescription>Manage your listings and availability</CardDescription>
          </CardHeader>
          <CardContent>
            {adSpaces.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No ad spaces listed yet</p>
                <Button onClick={() => navigate("/list-space")}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Your First Listing
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {adSpaces.map((space) => (
                  <div key={space.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold">{space.title}</h3>
                        <Badge variant={space.is_available ? "default" : "secondary"}>
                          {space.is_available ? "Available" : "Unavailable"}
                        </Badge>
                        <Badge variant="outline">{space.status}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {space.type} • {space.area}, {space.city} • ₹{space.price.toLocaleString()}/{space.price_unit}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => toggleAvailability(space.id, space.is_available)}
                      >
                        {space.is_available ? "Mark Unavailable" : "Mark Available"}
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleDelete(space.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ProviderDashboard;
