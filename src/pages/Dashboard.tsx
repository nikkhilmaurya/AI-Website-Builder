import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Plus, LogOut, Loader2, Trash2, Eye } from "lucide-react";
import { Session } from "@supabase/supabase-js";
import { formatDistanceToNow } from "date-fns";

interface Website {
  id: string;
  title: string;
  prompt: string;
  html_content: string;
  created_at: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [session, setSession] = useState<Session | null>(null);
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (!session) {
          navigate("/auth");
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (!session) {
        navigate("/auth");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    if (session) {
      loadWebsites();
    }
  }, [session]);

  const loadWebsites = async () => {
    try {
      const { data, error } = await supabase
        .from("generated_websites")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setWebsites(data || []);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error loading websites",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const handleDelete = async (id: string) => {
    try {
      const { error } = await supabase
        .from("generated_websites")
        .delete()
        .eq("id", id);

      if (error) throw error;

      setWebsites(websites.filter((w) => w.id !== id));
      toast({
        title: "Deleted",
        description: "Website deleted successfully",
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message,
      });
    }
  };

  const handleView = (website: Website) => {
    navigate(`/preview/${website.id}`, { state: { website } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl gradient-text">WebForge AI</span>
          </div>
          <div className="flex gap-3 items-center">
            <span className="text-sm text-muted-foreground hidden md:block">
              {session?.user?.email}
            </span>
            <Button variant="ghost" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Websites</h1>
            <p className="text-muted-foreground">
              Manage and view all your AI-generated websites
            </p>
          </div>
          <Button 
            className="gradient-primary glow-effect"
            onClick={() => navigate("/generate")}
          >
            <Plus className="h-4 w-4 mr-2" />
            Create New Website
          </Button>
        </div>

        {websites.length === 0 ? (
          <Card className="border-border border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Sparkles className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No websites yet</h3>
              <p className="text-muted-foreground mb-6 text-center max-w-md">
                Start creating your first AI-generated website. Just describe what you want and let AI do the magic!
              </p>
              <Button 
                className="gradient-primary"
                onClick={() => navigate("/generate")}
              >
                <Plus className="h-4 w-4 mr-2" />
                Create Your First Website
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websites.map((website) => (
              <Card key={website.id} className="border-border hover:border-primary transition-all duration-300">
                <CardHeader>
                  <CardTitle className="line-clamp-1">{website.title}</CardTitle>
                  <CardDescription className="line-clamp-2">
                    {website.prompt}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-xs text-muted-foreground mb-4">
                    Created {formatDistanceToNow(new Date(website.created_at), { addSuffix: true })}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => handleView(website)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View
                    </Button>
                    <Button 
                      variant="destructive"
                      size="icon"
                      onClick={() => handleDelete(website.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
