import { GraduationCap, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg">Get to know me better</p>
          </div>

          <Card className="shadow-card border-border bg-card">
            <CardContent className="p-8 space-y-6">
              <p className="text-lg leading-relaxed text-foreground">
                I'm a passionate B.Tech student specializing in Computer Science with a focus on
                Artificial Intelligence and Machine Learning. With a strong foundation in Python,
                machine learning algorithms, and AI tools, I'm dedicated to creating innovative
                solutions that leverage cutting-edge technology.
              </p>

              <p className="text-lg leading-relaxed text-foreground">
                My journey in tech has been driven by curiosity and a desire to solve real-world
                problems. From developing smart resume screening systems to building attendance
                management solutions, I enjoy working on projects that make a tangible impact.
              </p>

              <div className="grid md:grid-cols-2 gap-6 pt-4">
                <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                  <GraduationCap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Education</h3>
                    <p className="text-sm text-muted-foreground">
                      B.Tech in CSE (AI & ML)
                      <br />
                      Mohan Babu University
                      <br />
                      CGPA: 9.04/10.0
                      <br />
                      2022 - 2026
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-secondary rounded-lg">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Location</h3>
                    <p className="text-sm text-muted-foreground">
                      Tirupati, India
                      <br />
                      <br />
                      Open to remote opportunities
                      <br />
                      and relocation
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;
