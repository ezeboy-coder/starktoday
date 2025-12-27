import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MessageSquare } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Button } from '../components/ui/Button';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend API
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
      >
        <h1 className="editorial-headline mb-4">Contact Us</h1>
        <p className="text-editorial-gray text-lg mb-12">
          Have a story tip, feedback, or want to collaborate? We'd love to hear from you.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-500/20 border border-green-500 rounded-xl p-8 text-center"
          >
            <MessageSquare className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-green-400 mb-2">Message Sent!</h2>
            <p className="text-editorial-light">
              We'll get back to you as soon as possible.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <Input
                label="Email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <Input
              label="Subject"
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />

            <Textarea
              label="Message"
              rows={8}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />

            <Button type="submit" size="lg" className="w-full md:w-auto">
              Send Message <Send className="w-5 h-5 ml-2" />
            </Button>
          </form>
        )}

        <div className="mt-16 pt-12 border-t border-editorial-gray">
          <h2 className="text-2xl font-bold text-editorial-light mb-6">Editorial Submissions</h2>
          <div className="space-y-4 text-editorial-light">
            <p>
              We welcome pitches from freelance writers and contributors. Please include:
            </p>
            <ul className="list-disc list-inside space-y-2 text-editorial-gray">
              <li>Your writing samples or portfolio</li>
              <li>A brief pitch or outline of your proposed article</li>
              <li>Your areas of expertise</li>
            </ul>
            <p className="pt-4">
              Send your submissions to:{' '}
              <a href="mailto:editorial@stacktoday.net" className="text-accent hover:text-accent-dark flex items-center gap-2">
                <Mail className="w-4 h-4" />
                editorial@stacktoday.net
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

