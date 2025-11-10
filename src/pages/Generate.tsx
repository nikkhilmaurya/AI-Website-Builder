import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Loader2, ArrowLeft, Wand2 } from "lucide-react";
import { Session } from "@supabase/supabase-js";

const Generate = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [session, setSession] = useState<Session | null>(null);
  const [prompt, setPrompt] = useState("");
  const [title, setTitle] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generatedHtml, setGeneratedHtml] = useState("");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast({
        variant: "destructive",
        title: "Missing prompt",
        description: "Please describe the website you want to create",
      });
      return;
    }

    setGenerating(true);
    setGeneratedHtml("");

    try {
      const { data, error } = await supabase.functions.invoke("generate-website", {
        body: { prompt },
      });

      if (error) {
        if (error.message?.includes("429")) {
          toast({
            variant: "destructive",
            title: "Rate limit exceeded",
            description: "Too many requests. Please try again later.",
          });
        } else if (error.message?.includes("402")) {
          toast({
            variant: "destructive",
            title: "Credits required",
            description: "Please add credits to your workspace to continue using AI features.",
          });
        } else {
          throw error;
        }
        setGenerating(false);
        return;
      }

      if (data.html) {
        setGeneratedHtml(data.html);
        
        // Save to database if user is logged in
        if (session) {
          const { error: saveError } = await supabase
            .from("generated_websites")
            .insert({
              user_id: session.user.id,
              title: title || prompt.slice(0, 50),
              prompt: prompt,
              html_content: data.html,
            });

          if (saveError) {
            console.error("Error saving website:", saveError);
            toast({
              variant: "destructive",
              title: "Warning",
              description: "Website generated but couldn't be saved. Please try saving manually.",
            });
          } else {
            toast({
              title: "Success!",
              description: "Website generated and saved to your dashboard",
            });
          }
        }
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Generation failed",
        description: error.message || "Failed to generate website. Please try again.",
      });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate(session ? "/dashboard" : "/")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl gradient-text">WebForge AI</span>
            </div>
          </div>
          {session && (
            <Button variant="ghost" onClick={() => navigate("/dashboard")}>
              Dashboard
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Generate Your <span className="gradient-text">Dream Website</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Describe what you want, and AI will create it instantly
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <div className="space-y-6">
              <Card className="border-border">
                <CardContent className="pt-6 space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Website Title (Optional)</Label>
                    <Input
                      id="title"
                      placeholder="My Awesome Website"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      disabled={generating}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="prompt">Describe Your Website</Label>
                    <Textarea
                      id="prompt"
                      placeholder="Create a modern landing page for a coffee shop with a hero section, menu showcase, and contact form. Use warm brown tones and elegant fonts..."
                      className="min-h-[200px] resize-none"
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      disabled={generating}
                    />
                  </div>

                  <Button
                    className="w-full gradient-primary glow-effect"
                    size="lg"
                    onClick={handleGenerate}
                    disabled={generating}
                  >
                    {generating ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-5 w-5" />
                        Generate Website
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Example Prompts */}
              <Card className="border-border border-dashed">
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-3">Example Prompts</h3>
                  <div className="space-y-2">
                    {[
                      "A minimalist portfolio website for a photographer",
                      "Modern SaaS landing page with pricing section",
                      "Restaurant website with image gallery and reservation form",
                    ].map((example, i) => (
                      <button
                        key={i}
                        className="w-full text-left text-sm p-3 rounded-lg border border-border hover:border-primary transition-colors"
                        onClick={() => setPrompt(example)}
                        disabled={generating}
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Live Preview</h2>
                {generatedHtml && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const blob = new Blob([generatedHtml], { type: "text/html" });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement("a");
                      a.href = url;
                      a.download = "website.html";
                      a.click();
                    }}
                  >
                    Download HTML
                  </Button>
                )}
              </div>

              <Card className="border-border h-[600px] overflow-hidden">
                <CardContent className="p-0 h-full">
                  {generating ? (
                    <div className="flex flex-col items-center justify-center h-full">
                      <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                      <p className="text-muted-foreground">Creating your website...</p>
                    </div>
                  ) : generatedHtml ? (
                    <iframe
                      srcDoc={generatedHtml}
                      className="w-full h-full border-0"
                      title="Generated Website Preview"
                      sandbox="allow-scripts"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                      <Sparkles className="h-12 w-12 mb-4" />
                      <p>Your generated website will appear here</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Generate;
