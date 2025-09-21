import { motion } from 'framer-motion';
import { Instagram, Linkedin, Facebook, Briefcase } from 'lucide-react';

const SocialLinks = () => {
  const socialLinks = [
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://www.instagram.com/ahmed_nova_extention/',
      color: 'hover:text-pink-500'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/ahmed-ur-rehman-02325b361/',
      color: 'hover:text-blue-600'
    },
    {
      name: 'Fiverr',
      icon: Briefcase,
      url: 'https://www.fiverr.com/users/ahmedpytech',
      color: 'hover:text-green-500'
    },
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://www.facebook.com/profile.php?id=61573036478049',
      color: 'hover:text-blue-500'
    }
  ];

  return (
    <div className="flex items-center space-x-4">
      {socialLinks.map((social, index) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: 1.2 + index * 0.1, 
              type: "spring", 
              stiffness: 200 
            }}
            whileHover={{ 
              scale: 1.2, 
              y: -2,
              transition: { type: "spring", stiffness: 300 }
            }}
            whileTap={{ scale: 0.9 }}
            className={`p-3 glass-card rounded-full text-muted-foreground transition-all duration-300 magnetic-hover ${social.color}`}
            aria-label={social.name}
          >
            <Icon size={20} />
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;