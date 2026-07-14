import { useState } from 'react';
import { Mail, MessageSquare, MapPin, Send } from 'lucide-react';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/contexts/ToastContext';

export default function Contact() {
  const { success } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      success('Message sent! We\'ll get back to you soon.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 800);
  };

  return (
    <div className="container-content py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-ink-900 dark:text-white mb-3">Get in Touch</h1>
          <p className="text-ink-500 dark:text-ink-400 max-w-xl mx-auto">
            Have a question, feedback, or just want to say hello? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact info */}
          <div className="space-y-6">
            {[
              { Icon: Mail, label: 'Email', value: 'hello@inkwell.com' },
              { Icon: MessageSquare, label: 'Support', value: 'support@inkwell.com' },
              { Icon: MapPin, label: 'Office', value: 'San Francisco, CA' },
            ].map(({ Icon, label, value }) => (
              <div key={label} className="card-surface p-5">
                <div className="h-10 w-10 rounded-xl bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center mb-3">
                  <Icon className="h-5 w-5 text-brand-500" />
                </div>
                <p className="text-sm font-medium text-ink-900 dark:text-white">{label}</p>
                <p className="text-sm text-ink-500 dark:text-ink-400">{value}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="card-surface p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Your Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" required />
                <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
              </div>
              <Input label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's this about?" />
              <Textarea label="Message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Tell us more..." required />
              <div className="flex justify-end">
                <Button type="submit" loading={loading}>
                  <Send className="h-4 w-4" /> Send Message
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
