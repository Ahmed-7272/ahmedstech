import { motion } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';

interface ProjectCardProps {
  title: string;
  description: string;
  liveUrl: string;
  index: number;
}

const ProjectCard = ({ title, description, liveUrl, index }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.2,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -12,
        transition: { type: "spring", stiffness: 300 }
      }}
      className="professional-card group relative overflow-hidden"
    >
      {/* Gradient Overlay on Hover */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl"
      />

      <div className="relative z-10 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
              {title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>
          
          <motion.div
            whileHover={{ 
              scale: 1.1,
              rotate: 45,
              transition: { type: "spring", stiffness: 300 }
            }}
            className="p-2 rounded-lg bg-accent/50 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300"
          >
            <ArrowUpRight size={20} />
          </motion.div>
        </div>

        {/* CTA Button */}
        <motion.a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center space-x-2 w-full justify-center py-3 px-6 rounded-xl font-medium transition-all duration-300 bg-gradient-primary text-white shadow-medium hover:shadow-strong"
        >
          <ExternalLink size={18} />
          <span>View Live Project</span>
        </motion.a>
      </div>

      {/* Hover Border Effect */}
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        whileHover={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 rounded-2xl border-2 border-primary/20 pointer-events-none"
      />
    </motion.div>
  );
};

export default ProjectCard;