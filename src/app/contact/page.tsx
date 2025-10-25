import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import contact from "@/lib/contact.json";
import { addContactMessage } from "@/firebase/server";
import { redirect } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const metadata = {
  title: "Contact Us | think+",
  description: "Get in touch with Thinkplus Education. Address, phone, and email.",
};

export default async function ContactPage({ searchParams }: { searchParams?: Promise<{ ok?: string }> }) {
  const sp = await searchParams;
  const ok = sp?.ok === '1';

  async function submitContact(formData: FormData) {
    'use server';
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();
    if (!message) {
      redirect('/contact?ok=0');
    }
    await addContactMessage({ name: name || undefined, email: email || undefined, message });
    redirect('/contact?ok=1');
  }
  return (
    <div className="bg-background min-h-full">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-10">
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">Contact Us</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">We'd love to hear from you. Reach out via phone, email, or visit us at our center.</p>
          <div className="mt-3 text-sm text-muted-foreground">Home › Contact</div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 mt-0.5 text-primary" />
              <div>
                <p className="font-semibold">{contact.company}</p>
                {contact.addressLines.map((line, idx) => (
                  <p key={idx} className="text-muted-foreground">{line}</p>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">Call Now:</p>
                <p className="text-muted-foreground">{contact.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="font-semibold">Email Us:</p>
                <p className="text-muted-foreground">{contact.email}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Share your query</CardTitle>
          </CardHeader>
          <CardContent>
            {ok && (
              <Alert className="mb-4">
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>Message sent</AlertTitle>
                <AlertDescription>Thanks! We’ll get back to you shortly.</AlertDescription>
              </Alert>
            )}
            <form action={submitContact} className="space-y-3">
              <Input name="name" placeholder="Your name (optional)" />
              <Input type="email" name="email" placeholder="Your email (optional)" />
              <Textarea name="message" placeholder="Type your query here" required rows={5} />
              <Button type="submit" className="w-full">Send</Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3">Or email us at {contact.email}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
