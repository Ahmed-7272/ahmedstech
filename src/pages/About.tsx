import { motion } from 'framer-motion';
import { Calendar, Code, Brain, Users, Award, Target } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';

const About = () => {
  const stats = [
    { target: 2, label: 'Years Experience', suffix: '+' },
    { target: 20, label: 'Projects Completed', suffix: '+' },
    { target: 15, label: 'Happy Clients', suffix: '+' },
    { target: 3, label: 'Years in AI', suffix: '+' }
  ];

  const highlights = [
    {
      icon: Code,
      title: 'Full Stack Development',
      description: '2 years of experience building modern web applications with React, Next.js, Node.js, and Python.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Brain,
      title: 'AI Engineering',
      description: 'Expert in AI Agent Development, creating real-time voice and chat agents using cutting-edge technologies.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Calendar,
      title: 'Prompt Engineering',
      description: '3 years of experience optimizing AI prompts and developing intelligent conversational systems.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Users,
      title: 'No-Code Platforms',
      description: 'Skilled in Vapi, n8n, Relevance AI, and Twilio for rapid development and automation solutions.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Committed to delivering high-quality, scalable solutions that exceed client expectations.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: Target,
      title: 'Problem Solving',
      description: 'Passionate about tackling complex technical challenges with innovative and efficient solutions.',
      color: 'from-teal-500 to-green-500'
    }
  ];

  return (
    <div className="min-h-screen py-20 bg-gradient-cool">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center space-y-6 mb-20"
        >
          <h1 className="text-5xl sm:text-6xl font-bold gradient-text text-shimmer">About Me</h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            Passionate about building advanced applications, solving technical challenges, 
            and creating scalable solutions that make a real difference.
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <div className="glass-card rounded-3xl p-12 shadow-premium border-2 border-primary/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
              {stats.map((stat, index) => (
                <AnimatedCounter
                  key={stat.label}
                  target={stat.target}
                  label={stat.label}
                  suffix={stat.suffix}
                  index={index}
                />
              ))}
            </div>
          </div>
        </motion.section>

        {/* Enhanced Main Content with Profile Image */}
        <div className="grid lg:grid-cols-3 gap-20 items-start">
          {/* Left Column - Profile Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="lg:order-1"
          >
            <div className="relative">
              {/* Enhanced Background Glow */}
              <motion.div 
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-0 bg-gradient-secondary rounded-3xl blur-3xl"
              />
              
              {/* Profile Image Container */}
              <motion.div
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  transition: { type: "spring", stiffness: 200 }
                }}
                className="relative image-glow"
              >
                <div className="glass-card p-6 rounded-3xl shadow-premium">
                  <img 
                    src="/WhatsApp Image 2025-09-21 at 19.32.16_326dcdd3.jpg"
                    alt="Ahmed ur Rehman - Full Stack Developer & AI Engineer" 
                    className="w-full rounded-2xl shadow-strong"
                  />
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <motion.div 
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-accent rounded-full opacity-60"
              />
            </div>
          </motion.div>

          {/* Middle Column - Story */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="lg:order-2 lg:col-span-2 space-y-8"
          >
            <h2 className="text-4xl font-bold text-foreground mb-6">My Journey</h2>
            
            <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                With <strong className="text-foreground gradient-text-warm">2 years of experience in development</strong>, 
                I've established myself as a versatile Full Stack Web Developer and Full Stack AI Engineer. 
                My journey began with traditional web technologies and has evolved to encompass the latest 
                in artificial intelligence and automation.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                I specialize in <strong className="text-foreground">Python, React, Next.js, HTML, CSS, 
                JavaScript, Node.js, Express.js, and MongoDB</strong>, creating robust and scalable 
                applications that solve real-world problems. My expertise extends beyond traditional 
                development to include database design and optimization.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                As an <strong className="text-foreground">AI Agent Development Expert</strong>, I create 
                sophisticated real-time AI voice and chat agents that provide intelligent, responsive 
                user experiences. With <strong className="text-foreground">3 years of experience as a 
                Prompt Engineer</strong>, I understand how to craft effective AI interactions.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                My proficiency with <strong className="text-foreground">No-Code Platforms like Vapi, 
                n8n, Relevance AI, and Twilio</strong> allows me to rapidly prototype and deploy 
                solutions, bridging the gap between technical complexity and business needs.
              </motion.p>
            </div>
          </motion.div>
        </div>

        {/* Highlights Grid */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-24"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold gradient-text mb-6">What I Do Best</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              My expertise spans across multiple domains, ensuring comprehensive solutions for any project.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15, duration: 0.8 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="professional-card group relative overflow-hidden"
                >
                  {/* Gradient background overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-3xl`} />
                  
                  <div className="relative z-10 text-center space-y-4">
                    <motion.div 
                      whileHover={{ 
                        scale: 1.1, 
                        rotate: 5,
                        transition: { type: "spring", stiffness: 300 }
                      }}
                      className={`mx-auto w-16 h-16 bg-gradient-to-br ${highlight.color} rounded-2xl flex items-center justify-center text-white shadow-medium group-hover:shadow-glow transition-all duration-300`}
                    >
                      <Icon size={28} />
                    </motion.div>
                    <h3 className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-24 text-center"
        >
          <div className="glass-card rounded-3xl p-12 lg:p-16 shadow-premium border-2 border-primary/10 relative overflow-hidden">
            {/* Background decoration */}
            <motion.div 
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-primary opacity-5 rounded-full blur-2xl"
            />
            
            <h2 className="text-4xl font-bold gradient-text mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              Let's discuss how I can help bring your ideas to life with modern technology 
              and innovative solutions. I'm always excited to tackle new challenges.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://wa.me/923353083656', '_blank')}
              className="btn-hero text-lg px-12 py-4"
            >
              Start a Conversation
            </motion.button>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;