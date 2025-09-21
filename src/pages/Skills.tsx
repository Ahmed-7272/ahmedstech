import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Database, 
  Brain, 
  Workflow, 
  Globe, 
  Server,
  Smartphone,
  Cpu,
  Cloud,
  Bot
} from 'lucide-react';
import SkillCard from '../components/SkillCard';

const Skills = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'AI', 'No-Code'];

  const skills = [
    // Frontend
    { name: 'React', icon: Code, level: 95, category: 'Frontend' },
    { name: 'Next.js', icon: Globe, level: 90, category: 'Frontend' },
    { name: 'JavaScript', icon: Code, level: 92, category: 'Frontend' },
    { name: 'HTML/CSS', icon: Code, level: 95, category: 'Frontend' },
    { name: 'TailwindCSS', icon: Code, level: 88, category: 'Frontend' },
    
    // Backend
    { name: 'Python', icon: Server, level: 90, category: 'Backend' },
    { name: 'Node.js', icon: Server, level: 85, category: 'Backend' },
    { name: 'Express.js', icon: Server, level: 82, category: 'Backend' },
    { name: 'MongoDB', icon: Database, level: 88, category: 'Backend' },
    
    // AI
    { name: 'AI Agent Development', icon: Bot, level: 92, category: 'AI' },
    { name: 'Prompt Engineering', icon: Brain, level: 95, category: 'AI' },
    { name: 'Machine Learning', icon: Cpu, level: 78, category: 'AI' },
    
    // No-Code
    { name: 'Vapi', icon: Smartphone, level: 90, category: 'No-Code' },
    { name: 'n8n', icon: Workflow, level: 88, category: 'No-Code' },
    { name: 'Relevance AI', icon: Brain, level: 85, category: 'No-Code' },
    { name: 'Twilio', icon: Cloud, level: 82, category: 'No-Code' }
  ];

  const filteredSkills = selectedCategory === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4 mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold gradient-text">My Skills</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical expertise across web development, 
            artificial intelligence, and modern automation platforms.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-primary text-white shadow-medium'
                  : 'glass-card text-foreground hover:bg-accent/50'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SkillCard 
                name={skill.name}
                icon={skill.icon}
                level={skill.level}
                category={skill.category}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Summary Section */}
        <motion.section 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <div className="glass-card rounded-3xl p-8 lg:p-12 text-center">
            <h2 className="text-3xl font-bold gradient-text mb-6">
              Continuous Learning & Growth
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
              Technology evolves rapidly, and so do I. I'm constantly exploring new frameworks, 
              mastering emerging AI technologies, and refining my skills to deliver cutting-edge 
              solutions. My commitment to continuous learning ensures that I can tackle any 
              challenge with the most effective and modern approaches.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <motion.div 
                whileHover={{ y: -5 }}
                className="space-y-2"
              >
                <div className="text-2xl font-bold gradient-text">2+</div>
                <div className="text-muted-foreground">Years of Development</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="space-y-2"
              >
                <div className="text-2xl font-bold gradient-text">15+</div>
                <div className="text-muted-foreground">Technologies Mastered</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="space-y-2"
              >
                <div className="text-2xl font-bold gradient-text">3+</div>
                <div className="text-muted-foreground">Years in AI/Prompt Engineering</div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Skills;