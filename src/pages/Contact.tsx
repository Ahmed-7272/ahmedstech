import { motion } from 'framer-motion';
import { MessageCircle, Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone / WhatsApp',
      value: '0331 0484666',
      href: 'https://wa.me/923310484666',
      description: 'Available for calls and messages'
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'ahmednoob78@gmail.com',
      href: 'mailto:ahmednoob78@gmail.com',
      description: 'For detailed project discussions'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Pakistan',
      href: null,
      description: 'Available for remote work globally'
    },
    {
      icon: Clock,
      label: 'Response Time',
      value: 'Within 2-4 hours',
      href: null,
      description: 'Quick response guaranteed'
    }
  ];

  const handleWhatsAppContact = () => {
    window.open('https://wa.me/923310484666', '_blank');
  };

  const handleEmailContact = () => {
    window.open('mailto:ahmednoob78@gmail.com', '_blank');
  };

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text">Get In Touch</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to start your next project? Let's discuss how I can help bring your ideas to life 
            with modern technology and innovative solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-foreground">Let's Connect</h2>
              <p className="text-muted-foreground leading-relaxed">
                I'm always open to discussing new opportunities, innovative projects, 
                and ways to help bring your digital vision to reality. Whether you need 
                a complete web application, AI integration, or technical consultation, 
                I'm here to help.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <motion.div
                    key={contact.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    whileHover={{ x: 8 }}
                    className={`professional-card group ${contact.href ? 'cursor-pointer' : ''}`}
                    onClick={() => contact.href && window.open(contact.href, '_blank')}
                  >
                    <div className="flex items-start space-x-4">
                      <motion.div 
                        whileHover={{ 
                          scale: 1.1,
                          rotate: 5,
                          transition: { type: "spring", stiffness: 300 }
                        }}
                        className="p-3 rounded-xl bg-gradient-primary text-white flex-shrink-0 group-hover:shadow-glow transition-all duration-300"
                      >
                        <Icon size={24} />
                      </motion.div>
                      <div className="space-y-1">
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                          {contact.label}
                        </h3>
                        <p className="text-foreground font-medium">{contact.value}</p>
                        <p className="text-sm text-muted-foreground">{contact.description}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column - Quick Actions */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Primary CTA */}
            <div className="glass-card rounded-3xl p-8">
              <div className="text-center space-y-6">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  className="mx-auto w-20 h-20 bg-gradient-primary rounded-3xl flex items-center justify-center text-white shadow-glow"
                >
                  <MessageCircle size={32} />
                </motion.div>
                
                <div className="space-y-3">
                  <h3 className="text-2xl font-bold gradient-text">Start a Conversation</h3>
                  <p className="text-muted-foreground">
                    Ready to discuss your project? Send me a message on WhatsApp 
                    for quick communication and project planning.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleWhatsAppContact}
                  className="btn-hero w-full group"
                >
                  <MessageCircle className="mr-2 w-5 h-5" />
                  <span>Chat on WhatsApp</span>
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>

            {/* Email Alternative */}
            <div className="glass-card rounded-3xl p-8">
              <div className="text-center space-y-6">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                  className="mx-auto w-16 h-16 bg-gradient-secondary rounded-2xl flex items-center justify-center text-white shadow-medium"
                >
                  <Mail size={24} />
                </motion.div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground">Prefer Email?</h3>
                  <p className="text-muted-foreground text-sm">
                    For detailed project requirements and formal communications, 
                    feel free to reach out via email.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleEmailContact}
                  className="btn-hero-outline w-full"
                >
                  <Mail className="mr-2 w-4 h-4" />
                  <span>Send Email</span>
                </motion.button>
              </div>
            </div>

            {/* Availability Notice */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass-card rounded-2xl p-6 border-l-4 border-primary"
            >
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse" />
                <div className="space-y-1">
                  <h4 className="font-semibold text-foreground">Currently Available</h4>
                  <p className="text-sm text-muted-foreground">
                    Taking on new projects and ready to start immediately. 
                    Flexible with timezones and committed to delivering excellence.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="glass-card rounded-3xl p-8 lg:p-12">
            <h2 className="text-3xl font-bold gradient-text mb-4">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Every great project starts with a conversation. Whether you have a clear vision 
              or just an idea, I'm here to help you navigate the technical landscape and 
              create solutions that exceed expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleWhatsAppContact}
                className="btn-hero"
              >
                Start Project Discussion
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEmailContact}
                className="btn-hero-outline"
              >
                Request Consultation
              </motion.button>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Contact;