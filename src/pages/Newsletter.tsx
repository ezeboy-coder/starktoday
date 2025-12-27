import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Check, ArrowRight } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend API
    console.log('Newsletter subscription:', email);
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 5000);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto text-center"
      >
        <div className="mb-12">
          <Mail className="w-16 h-16 text-accent mx-auto mb-6" />
          <h1 className="editorial-headline mb-4">Subscribe to Our Newsletter</h1>
          <p className="text-editorial-gray text-lg max-w-2xl mx-auto">
            Get the latest technology news, insights, and analysis delivered straight to your inbox. 
            No spam, just quality journalism.
          </p>
        </div>

        {subscribed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-green-500/20 border border-green-500 rounded-xl p-12"
          >
            <Check className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-green-400 mb-4">You're Subscribed!</h2>
            <p className="text-editorial-light">
              Check your email to confirm your subscription. Welcome to StackToday!
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-r from-accent/10 to-primary-500/10 rounded-2xl p-12 border border-accent/20"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <Input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1"
              />
              <Button type="submit" size="lg">
                Subscribe <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            <p className="text-sm text-editorial-gray">
              By subscribing, you agree to our Privacy Policy. You can unsubscribe at any time.
            </p>
          </motion.form>
        )}

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div>
            <h3 className="text-xl font-bold text-editorial-light mb-3">Daily Digest</h3>
            <p className="text-editorial-gray">
              Get a curated summary of the day's most important tech news every morning.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-editorial-light mb-3">Weekly Roundup</h3>
            <p className="text-editorial-gray">
              A comprehensive weekly summary of the biggest stories and trends.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-editorial-light mb-3">Breaking News</h3>
            <p className="text-editorial-gray">
              Instant notifications for major breaking stories as they happen.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

