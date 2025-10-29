import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileSearch, Users } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Smart Resume Screening and Shortlisting Solution',
      description:
        'Developed an AI-powered system to extract and rank PDF resumes based on job descriptions using TF-IDF and cosine similarity algorithms. The system automates the recruitment process, making it faster and more efficient.',
      technologies: ['Python', 'Streamlit', 'PyPDF2', 'Scikit-learn', 'TF-IDF', 'Machine Learning'],
      icon: FileSearch,
    },
    {
      title: 'Student Attendance Management System',
      description:
        'Created a comprehensive attendance tracking solution using Python and SQL. The system efficiently records student attendance, tracks patterns, and generates detailed reports for educational institutions.',
      technologies: ['Python', 'SQL', 'Database Management', 'Data Processing'],
      icon: Users,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg">Some of my recent work</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Card
                  key={index}
                  className="shadow-card border-border bg-card hover:shadow-glow transition-smooth group"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <CardTitle className="text-xl mt-4">{project.title}</CardTitle>
                    <CardDescription className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                          className="bg-secondary text-secondary-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
