import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Sparkles, Code, Zap, Globe } from "lucide-react";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border backdrop-blur-sm fixed w-full z-50 bg-background/80">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl gradient-text">AI Websites Builder</span>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate("/auth")}>
              Sign In
            </Button>
            <Button className="gradient-primary" onClick={() => navigate("/auth")}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border mb-8 bg-card">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              Powered by Gemini AI
            </span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build Websites with
            <span className="gradient-text"> AI Magic</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Transform your ideas into beautiful, responsive websites in seconds. 
            Just describe what you want, and let AI do the heavy lifting.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              size="lg" 
              className="gradient-primary glow-effect text-lg h-14 px-8"
              onClick={() => navigate("/auth")}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Start Creating Free
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="text-lg h-14 px-8"
              onClick={() => navigate("/generate")}
            >
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Why Choose <span className="gradient-text">AI Websites Builder</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-border bg-card hover:border-primary transition-all duration-300">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-6">
                <Zap className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Generate complete websites in seconds. No coding required, 
                just describe your vision and watch it come to life.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-border bg-card hover:border-primary transition-all duration-300">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-6">
                <Code className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Clean Code</h3>
              <p className="text-muted-foreground">
                Get production-ready HTML, CSS, and JavaScript. 
                Fully customizable and ready to deploy anywhere.
              </p>
            </div>

            <div className="p-8 rounded-2xl border border-border bg-card hover:border-primary transition-all duration-300">
              <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Responsive Design</h3>
              <p className="text-muted-foreground">
                Every website is mobile-friendly and optimized for 
                all devices. Beautiful on desktop, tablet, and mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="p-12 rounded-3xl gradient-primary relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20"></div>
            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-primary-foreground/90 mb-8 text-lg">
                Join thousands of creators using AI to build their dream websites
              </p>
              <Button 
                size="lg" 
                variant="secondary"
                className="text-lg h-14 px-8"
                onClick={() => navigate("/auth")}
              >
                Get Started Now
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-6">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>&copy; 2025 AI Websites Builder. Powered by Gemini AI.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
