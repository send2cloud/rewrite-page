import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from "@/components/ui/use-toast";
import { ThemeToggle } from "@/components/ThemeToggle";
import { StyleGrid } from "@/components/home/StyleGrid";
import { UrlForm } from "@/components/home/UrlForm";
import SiteFooter from "@/components/SiteFooter";
import { validateUrl, stripProtocol } from "@/core/url";

const SAMPLE_URLS = [
  'lite.cnn.com/2026/12/28/world/girl-dinner-diaries-reddit',
  'lite.cnn.com/2026/12/26/us/colorado-cold-case-murder-charges',
  'lite.cnn.com/2026/12/28/americas/cubas-drone-missile-programs-what-we-know-intl',
  'lite.cnn.com/2026/12/28/politics/democrats-trump-cuba-strikes-congress',
];

const Index = () => {
  const [url, setUrl] = useState(() => SAMPLE_URLS[Math.floor(Math.random() * SAMPLE_URLS.length)]);
  const isValidUrl = validateUrl(url);
  const [customStyle, setCustomStyle] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname;
    if (path.length > 1) {
      const targetUrl = path.substring(1);
      if (!targetUrl.includes('/')) {
        navigate(`/tldr/${encodeURIComponent(targetUrl)}`);
      } else {
        navigate(`/${targetUrl}`);
      }
    }
  }, [location.pathname]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidUrl) {
      toast({ title: "Invalid URL", description: "Please enter a valid URL", variant: "destructive" });
      return;
    }
    const clean = stripProtocol(url.trim());
    navigate(customStyle.trim() ? `/${customStyle.trim()}/${clean}` : `/tldr/${clean}`);
  };

  const handleStyleClick = (styleId: string) => {
    if (isValidUrl) {
      navigate(`/${styleId}/${stripProtocol(url.trim())}`);
    } else {
      setCustomStyle(styleId);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <header className="px-6 py-5 flex justify-between items-center">
        <div className="text-xl font-serif font-bold tracking-tight">rewrite.page</div>
        <ThemeToggle />
      </header>

      <main className="max-w-2xl mx-auto px-5 pt-16 pb-24">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight mb-3">
          Rewrite any page.
        </h1>
        <p className="text-muted-foreground mb-10 text-base">
          Paste a link. Tap a modifier. Read it your way.
        </p>

        <UrlForm
          url={url}
          customStyle={customStyle}
          isValidUrl={isValidUrl}
          onUrlChange={setUrl}
          onStyleChange={(e) => setCustomStyle(e.target.value)}
          onSubmit={handleSubmit}
        >
          <section aria-labelledby="modifier-heading" className="space-y-3 pt-2">
            <div className="space-y-1">
              <h2 id="modifier-heading" className="text-sm font-medium">Choose a modifier</h2>
              <p id="modifier-help" role="status" className="text-sm text-muted-foreground">
                {isValidUrl
                  ? 'Tap one to rewrite immediately. No extra step.'
                  : 'Add a valid link first. You can still pick a modifier.'}
              </p>
            </div>
            <StyleGrid
              selectedStyle={customStyle}
              onStyleClick={handleStyleClick}
            />
          </section>
        </UrlForm>

        <SiteFooter className="mt-20 text-muted-foreground/70">
          <p>A creative experiment. Nothing you rewrite is saved.</p>
          <p>Rewrites are AI‑generated and may be inaccurate. Original content belongs to its owners. Not affiliated with any publisher.</p>
        </SiteFooter>
      </main>
    </div>
  );
};

export default Index;
