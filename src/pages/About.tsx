import { motion } from 'framer-motion';
import { Target, Award, Users, Zap } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Credibility First',
      description: 'We source from verified outlets and maintain strict editorial standards.',
    },
    {
      icon: Zap,
      title: 'Speed & Accuracy',
      description: 'Breaking news delivered fast, without compromising on accuracy.',
    },
    {
      icon: Users,
      title: 'Global Perspective',
      description: 'Covering technology stories from around the world.',
    },
    {
      icon: Award,
      title: 'Editorial Excellence',
      description: 'Quality journalism that informs and engages our readers.',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <h1 className="editorial-headline mb-6">About StackToday</h1>
        
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-editorial-light editorial-body mb-6">
            StackToday.net is a global technology news platform dedicated to delivering fast, 
            credible, and beautifully presented tech news. We cover everything from AI and machine 
            learning to startups, software development, gadgets, cybersecurity, Web3, and the future 
            of technology.
          </p>
          
          <p className="text-editorial-light editorial-body mb-6">
            Our mission is to keep you informed about the technologies shaping our world, with 
            editorial-grade journalism that cuts through the noise. We believe in presenting complex 
            topics in an accessible way, without dumbing them down.
          </p>
          
          <h2 className="editorial-subheadline mt-12 mb-6">Our Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 bg-editorial-charcoal rounded-xl border border-editorial-gray"
              >
                <value.icon className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-xl font-bold text-editorial-light mb-2">
                  {value.title}
                </h3>
                <p className="text-editorial-gray">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          <h2 className="editorial-subheadline mt-12 mb-6">Editorial Philosophy</h2>
          
          <p className="text-editorial-light editorial-body mb-6">
            At StackToday, we believe that technology journalism should be both informative and 
            accessible. We strive to:
          </p>
          
          <ul className="list-disc list-inside space-y-2 text-editorial-light editorial-body mb-6">
            <li>Provide context and analysis, not just news</li>
            <li>Maintain independence and editorial integrity</li>
            <li>Cover diverse perspectives and voices</li>
            <li>Explain complex topics clearly</li>
            <li>Hold technology companies accountable</li>
          </ul>
          
          <h2 className="editorial-subheadline mt-12 mb-6">Contact Us</h2>
          
          <p className="text-editorial-light editorial-body mb-6">
            Have a story tip, feedback, or want to work with us?{' '}
            <a href="/contact" className="text-accent hover:text-accent-dark">
              Get in touch
            </a>.
          </p>
        </div>
      </motion.div>
    </div>
  );
};


