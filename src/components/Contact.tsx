import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ksaketh80@gmail.com',
      link: 'mailto:ksaketh80@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 9063122301',
      link: 'tel:+919063122301',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/saketh-kakarla',
      link: 'https://linkedin.com/in/saketh-kakarla',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/sairangasaketh',
      link: 'https://github.com/sairangasaketh',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              I'm always open to discussing new projects, opportunities, or collaborations
            </p>
          </div>

          <Card className="shadow-card border-border bg-card">
            <CardContent className="p-8">
              <div className="grid sm:grid-cols-2 gap-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={index}
                      href={item.link}
                      target={item.link.startsWith('http') ? '_blank' : undefined}
                      rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-start gap-4 p-4 bg-secondary rounded-lg hover:bg-secondary/80 hover:shadow-glow transition-smooth group"
                    >
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                        <p className="font-medium text-foreground truncate">{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>

              <div className="mt-8 pt-8 border-t border-border text-center">
                <p className="text-muted-foreground mb-4">
                  Feel free to reach out for collaborations or just a friendly hello
                </p>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:shadow-glow transition-smooth"
                  asChild
                >
                  <a href="mailto:ksaketh80@gmail.com">Send an Email</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
