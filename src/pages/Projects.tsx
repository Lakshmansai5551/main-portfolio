import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import aiStudyAssistant from "@/assets/ai-study-assistant.jpg";
import postureDetection from "@/assets/posture-detection.jpg";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Study Assistant",
      description: "A comprehensive productivity tool designed to combat procrastination and enhance learning efficiency through intelligent scheduling and distraction management.",
      longDescription: "This innovative study assistant leverages artificial intelligence to create personalized study schedules based on user behavior patterns, learning preferences, and academic goals. The application features smart distraction blocking, real-time productivity tracking, and calendar integration to optimize study sessions. Built with a focus on user experience, it provides insights into study habits and suggests improvements for better academic performance.",
      features: [
        "Smart scheduling based on AI algorithms",
        "Intelligent distraction blocking system",
        "Calendar-based task management with priority scoring",
        "Real-time productivity analytics and insights",
        "Adaptive learning recommendations",
        "Cross-platform synchronization"
      ],
      tech: ["Python", "React Native", "Node.js", "OpenCV", "TensorFlow", "SQLite"],
      image: aiStudyAssistant,
      challenges: "Implementing effective distraction detection algorithms and creating a non-intrusive user experience while maintaining high accuracy in productivity tracking.",
      impact: "Designed to help students improve focus by 40% and reduce procrastination through data-driven insights and personalized recommendations."
    },
    {
      title: "Posture Detection System",
      description: "A real-time computer vision system that monitors upper body posture and provides instant feedback to prevent health issues.",
      longDescription: "This advanced posture monitoring system uses computer vision and machine learning to analyze sitting posture in real-time. The application detects various posture problems including slouching, forward head posture, and shoulder misalignment. It provides immediate visual and audio feedback to help users maintain healthy posture throughout their workday, potentially preventing long-term musculoskeletal issues.",
      features: [
        "Real-time upper body posture monitoring using MediaPipe",
        "Advanced slouching and head tilt detection algorithms",
        "Customizable warning system with visual and audio alerts",
        "Posture analytics and daily/weekly reports",
        "Calibration system for different body types",
        "Background operation with minimal system resources"
      ],
      tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "Tkinter", "Windows API"],
      image: postureDetection,
      challenges: "Achieving accurate pose estimation across different lighting conditions and body types while maintaining real-time performance on standard hardware.",
      impact: "Successfully detects poor posture with 92% accuracy and has been tested with 20+ users, showing significant improvement in posture awareness.",
      duration: "20 Days",
      environment: "Windows",
      role: "Individual Developer"
    }
  ];
  
  return (
    <Layout>
      <main className="container py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-4xl font-bold mb-8">Projects</h1>
          <p className="text-muted-foreground mb-12 text-lg">
            Here are some of the projects I've worked on, showcasing my skills in full-stack development, 
            artificial intelligence, and computer vision.
          </p>
          
          <div className="space-y-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="overflow-hidden">
                  <div className="grid lg:grid-cols-2 gap-0">
                    <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover min-h-[300px]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>
                    
                    <div className="p-6 lg:p-8">
                      <CardHeader className="p-0 mb-4">
                        <CardTitle className="text-2xl mb-2">{project.title}</CardTitle>
                        <p className="text-muted-foreground">{project.description}</p>
                      </CardHeader>
                      
                      <CardContent className="p-0 space-y-6">
                        <div>
                          <h4 className="font-semibold mb-2">Overview</h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.longDescription}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-3">Key Features</h4>
                          <ul className="space-y-1">
                            {project.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start text-sm">
                                <span className="text-primary mr-2 mt-1">•</span>
                                <span className="text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold mb-2">Technologies Used</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.tech.map((tech) => (
                              <Badge key={tech} variant="secondary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        {project.challenges && (
                          <div>
                            <h4 className="font-semibold mb-2">Challenges & Solutions</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {project.challenges}
                            </p>
                          </div>
                        )}
                        
                        {project.impact && (
                          <div>
                            <h4 className="font-semibold mb-2">Impact & Results</h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {project.impact}
                            </p>
                          </div>
                        )}
                        
                        {(project.duration || project.environment || project.role) && (
                          <div className="pt-4 border-t border-border">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                              {project.duration && (
                                <div>
                                  <span className="font-medium">Duration:</span>
                                  <span className="text-muted-foreground ml-1">{project.duration}</span>
                                </div>
                              )}
                              {project.environment && (
                                <div>
                                  <span className="font-medium">Environment:</span>
                                  <span className="text-muted-foreground ml-1">{project.environment}</span>
                                </div>
                              )}
                              {project.role && (
                                <div>
                                  <span className="font-medium">Role:</span>
                                  <span className="text-muted-foreground ml-1">{project.role}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </Layout>
  );
};

export default Projects;