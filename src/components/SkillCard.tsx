import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SkillCardProps {
  name: string;
  icon: LucideIcon;
  level: number;
  category: string;
  index: number;
}

const SkillCard = ({ name, icon: Icon, level, category, index }: SkillCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        y: -8,
        transition: { type: "spring", stiffness: 300 }
      }}
      className="professional-card group"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Icon */}
        <motion.div 
          whileHover={{ 
            scale: 1.1, 
            rotate: 5,
            transition: { type: "spring", stiffness: 300 }
          }}
          className="p-4 rounded-2xl bg-gradient-primary text-white shadow-medium group-hover:shadow-glow transition-all duration-300"
        >
          <Icon size={32} />
        </motion.div>

        {/* Skill Name */}
        <h3 className="font-semibold text-lg text-foreground">{name}</h3>

        {/* Category */}
        <span className="text-sm text-muted-foreground px-3 py-1 rounded-full bg-accent/50">
          {category}
        </span>

        {/* Progress Bar */}
        <div className="w-full space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Proficiency</span>
            <span className="text-primary font-medium">{level}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${level}%` }}
              transition={{ duration: 1.5, delay: 0.5 + index * 0.1 }}
              className="h-2 rounded-full bg-gradient-primary"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;