'use client';

import { MessageCircle, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Input } from './ui/input';
import { Separator } from './ui/separator';

export default function LiveChat() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 h-16 w-16 rounded-full bg-accent text-accent-foreground shadow-lg transition-transform hover:scale-110 hover:bg-accent/90"
          aria-label="Open live chat"
        >
          <MessageCircle className="h-8 w-8" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className="w-80 rounded-lg border-2 p-0 shadow-2xl sm:w-96"
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        <div className="flex flex-col">
          <div className="flex items-center justify-between p-4">
            <h3 className="font-headline font-semibold">Chat with Us</h3>
          </div>
          <Separator />
          <div className="flex h-80 flex-col gap-4 overflow-y-auto p-4">
            <div className="flex items-end gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                <MessageCircle className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="max-w-[75%] rounded-lg bg-muted p-3 text-sm">
                <p>Hello! How can we help you today?</p>
              </div>
            </div>
          </div>
          <Separator />
          <div className="p-4">
            <form className="flex items-center gap-2">
              <Input
                placeholder="Type your message..."
                className="flex-1"
                aria-label="Chat message input"
              />
              <Button type="submit" size="icon" aria-label="Send message">
                <Send className="h-5 w-5" />
              </Button>
            </form>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
