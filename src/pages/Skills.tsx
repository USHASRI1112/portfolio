import { Award } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillCategories } from "@/data/portfolio";
import SkillIcon from "@/components/SkillIcon";

const Skills = () => {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="animate-fade-in text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Skills
        </h1>
        <p className="animate-fade-in-delay-1 mt-4 text-muted-foreground">
          Technologies I work with.
        </p>

        {/* Skills Grid */}
        <div className="mt-12">
          <h2 className="animate-fade-in-delay-1 text-xl font-semibold text-foreground">
            Technical Skills
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                className="animate-fade-in-up card-hover"
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <span className="text-portfolio-accent">
                      <SkillIcon iconName={category.iconName} className="h-5 w-5" />
                    </span>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className={skill.details?.length ? "w-full space-y-1" : undefined}>
                        <span className="skill-badge">
                          <SkillIcon iconName={skill.iconName} />
                          {skill.name}
                        </span>
                        {Boolean(skill.details?.length) && (
                          <p className="text-xs text-muted-foreground">{skill.details.join(" · ")}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Button variant="outline" className="mt-8" asChild>
          <Link to="/certifications"><Award className="mr-2 h-4 w-4" /> View certifications</Link>
        </Button>
      </div>
    </section>
  );
};

export default Skills;
