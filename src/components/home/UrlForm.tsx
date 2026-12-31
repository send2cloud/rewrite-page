import React, { useRef, useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clipboard, X } from "lucide-react";

interface UrlFormProps {
  url: string;
  customStyle: string;
  isValidUrl: boolean;
  onUrlChange: (value: string) => void;
  onStyleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  children?: React.ReactNode;
}

export const UrlForm = ({ url, customStyle, isValidUrl, onUrlChange, onStyleChange, onSubmit, children }: UrlFormProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const revision = useRef(0);
  const [isPasting, setIsPasting] = useState(false);
  const [pasteMessage, setPasteMessage] = useState('');

  const changeUrl = (value: string) => {
    revision.current += 1;
    setPasteMessage('');
    onUrlChange(value);
  };

  const clearUrl = () => {
    changeUrl('');
    inputRef.current?.focus();
  };

  const pasteLink = async () => {
    const currentRevision = revision.current;
    setIsPasting(true);
    setPasteMessage('');
    try {
      const text = (await navigator.clipboard.readText()).trim();
      // A delayed clipboard result must not overwrite a newer edit or Clear.
      if (revision.current !== currentRevision) return;
      if (text) changeUrl(text);
      else setPasteMessage('Clipboard is empty. Copy a link first.');
      inputRef.current?.focus();
    } catch {
      if (revision.current !== currentRevision) return;
      setPasteMessage('Tap the URL field and hold to paste, or use Ctrl/Cmd + V.');
      inputRef.current?.focus();
    } finally {
      setIsPasting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="page-url" className="block text-sm font-medium">Page URL</label>
        <Input
          ref={inputRef}
          id="page-url"
          type="text"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Paste your article link"
          value={url}
          onChange={(e) => changeUrl(e.target.value)}
          aria-describedby={pasteMessage ? 'paste-message' : undefined}
          className="h-12 min-w-0 bg-muted/50 border-border text-base md:text-base"
        />
        <div className="flex gap-3">
          <Button type="button" variant="outline" onClick={pasteLink} disabled={isPasting} className="h-11 flex-1">
            <Clipboard aria-hidden="true" className="h-4 w-4" />
            Paste link
          </Button>
          <Button type="button" variant="outline" onClick={clearUrl} disabled={!url} className="h-11 flex-1">
            <X aria-hidden="true" className="h-4 w-4" />
            Clear
          </Button>
        </div>
        <p id="paste-message" role="status" className={pasteMessage ? 'text-sm text-muted-foreground' : 'sr-only'}>{pasteMessage}</p>
      </div>
      {children}
      <div className="space-y-2">
        <label htmlFor="rewrite-style" className="block text-sm font-medium">Style</label>
        <Input
          id="rewrite-style"
          type="text"
          placeholder="Or write your own: Singlish, motivational…"
          value={customStyle}
          onChange={onStyleChange}
          className="h-12 min-w-0 bg-muted/50 border-border text-base md:text-base"
        />
      </div>
      <Button type="submit" disabled={!isValidUrl} className="h-12 w-full text-base">
        Rewrite
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Button>
    </form>
  );
};
