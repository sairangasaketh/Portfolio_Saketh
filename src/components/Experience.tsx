import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Google AI-ML Virtual Internship',
      organization: 'Eduskills',
      description:
        'Gained hands-on experience in AI/ML concepts and tools through practical projects and real-world applications.',
      type: 'Virtual Internship',
    },
    {
      title: 'BCG Gen-AI Job Simulation',
      organization: 'Forage',
      description:
        'Worked on simulated AI projects, gaining insights into real-world business applications and use cases of Generative AI.',
      type: 'Virtual Internship',
    },
  ];

  const certifications = [
    'Python Programming - Udemy',
    'IBM Introduction to AI - Coursera',
    'Generative AI Fundamentals - Google',
    'AI Primer Certification - Infosys Springboard',
    'SQL Certification - HackerRank',
    'Pearson MePro Expert',
  ];

  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Experience & <span className="text-gradient">Certifications</span>
            </h2>
            <p className="text-muted-foreground text-lg">My professional journey</p>
          </div>

          <div className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Virtual Internships</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {experiences.map((exp, index) => (
                  <Card
                    key={index}
                    className="shadow-card border-border bg-card hover:shadow-glow transition-smooth"
                  >
                    <CardHeader>
                      <Badge className="w-fit mb-2 bg-primary/10 text-primary hover:bg-primary/20">
                        {exp.type}
                      </Badge>
                      <CardTitle className="text-xl">{exp.title}</CardTitle>
                      <CardDescription className="text-primary font-medium">
                        {exp.organization}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Certifications</h3>
              </div>

              <Card className="shadow-card border-border bg-card">
                <CardContent className="p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {certifications.map((cert, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-smooth"
                      >
                        <Award className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
