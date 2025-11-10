import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";

const Preview = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const website = location.state?.website;

  if (!website) {
    navigate("/dashboard");
    return null;
  }

  const handleDownload = () => {
    const blob = new Blob([website.html_content], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${website.title.replace(/\s+/g, "-").toLowerCase()}.html`;
    a.click();
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="border-b border-border">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="font-semibold">{website.title}</h1>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {website.prompt}
              </p>
            </div>
          </div>
          <Button onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
        </div>
      </header>
      <div className="flex-1 overflow-hidden">
        <iframe
          srcDoc={website.html_content}
          className="w-full h-full border-0"
          title={website.title}
          sandbox="allow-scripts"
        />
      </div>
    </div>
  );
};

export default Preview;
