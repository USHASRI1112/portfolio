import { useState } from "react";
import { Mail, Phone, Github, Linkedin, Send, ArrowUpRight, Loader, Code2, Link as LinkIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { contactLinks } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import type { ContactLink } from "@/types/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  Mail: <Mail className="h-5 w-5" />,
  Phone: <Phone className="h-5 w-5" />,
  Github: <Github className="h-5 w-5" />,
  Code2: <Code2 className="h-5 w-5" />,
  Linkedin: <Linkedin className="h-5 w-5" />,
};

const profileLinkIds = new Set(["github", "leetcode"]);
const profileLinks = contactLinks.filter(({ id }) => profileLinkIds.has(id));
const otherContactLinks = contactLinks.filter(({ id }) => !profileLinkIds.has(id));

function ContactCard({ link, compact = false }: { link: ContactLink; compact?: boolean }) {
  const isExternal = link.href.startsWith("http");

  return (
    <a
      href={link.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cn(
        "group flex min-w-0 items-center gap-4 rounded-xl border border-border bg-card p-3 transition-all duration-300 hover:border-portfolio-accent/50 hover:shadow-md",
        compact && "gap-2 p-2 sm:p-3",
      )}
    >
      <div className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-portfolio-accent-light group-hover:text-portfolio-accent",
        compact && "h-8 w-8 sm:h-10 sm:w-10",
      )}>
        {iconMap[link.iconName] ?? <LinkIcon className="h-5 w-5" />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground">{link.label}</p>
        <p className="truncate text-sm text-muted-foreground">{link.value}</p>
      </div>
      {!compact && (
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-all group-hover:opacity-100" />
      )}
    </a>
  );
}

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/.netlify/functions/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error ?? "Failed to send message. Please try again.");
      }

      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to send message. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="animate-fade-in text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Get in Touch
        </h1>
        <p className="animate-fade-in-delay-1 mt-4 max-w-xl text-muted-foreground">
          I'm always open to discussing new opportunities and interesting
          projects.
        </p>

        <div className="mt-12 grid gap-8 lg:gap-12 md:grid-cols-2 lg:grid-cols-2">
          {/* Contact Links */}
          <div className="animate-fade-in-delay-2 space-y-6">
            <h2 className="text-lg font-semibold text-foreground">
              Contact Information
            </h2>
            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-1">
              {otherContactLinks.map((link) => <ContactCard key={link.id} link={link} />)}
              <div className="grid grid-cols-2 gap-3 sm:col-span-2 md:col-span-1">
                {profileLinks.map((link) => <ContactCard key={link.id} link={link} compact />)}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in-delay-3">
            <h2 className="mb-6 text-lg font-semibold text-foreground">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">
                    Name
                  </Label>
                  <Input
                    id="name"
                    maxLength={120}
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    placeholder="Your name"
                    className="h-11"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    maxLength={254}
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    placeholder="your@email.com"
                    className="h-11"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium">
                  Message
                </Label>
                <Textarea
                  id="message"
                  maxLength={5000}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  required
                  placeholder="Your message..."
                  rows={4}
                  className="resize-none sm:rows-6 md:rows-8"
                />
              </div>
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11"
              >
                {isLoading ? (
                  <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
