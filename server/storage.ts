import { type Project, type InsertProject, type Skill, type InsertSkill, type ContactMessage, type InsertContactMessage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProjects(): Promise<Project[]>;
  createProject(project: InsertProject): Promise<Project>;
  
  getSkillsByCategory(): Promise<Record<string, Skill[]>>;
  createSkill(skill: InsertSkill): Promise<Skill>;
  
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private skills: Map<string, Skill>;
  private contactMessages: Map<string, ContactMessage>;

  constructor() {
    this.projects = new Map();
    this.skills = new Map();
    this.contactMessages = new Map();
    
    // Initialize with sample data
    this.initializeData();
  }

  private initializeData() {
    // Sample projects
    const sampleProjects: Project[] = [
      {
        id: randomUUID(),
        name: "E-Commerce App",
        description: "A fully-featured e-commerce application with payment integration, product catalog, and user management.",
        techStack: ["Flutter", "Firebase", "Stripe"],
        githubUrl: "https://github.com/johndeveloper/ecommerce-app",
        liveUrl: "https://ecommerce-demo.app",
        imageUrl: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Fitness Tracker",
        description: "Track workouts, monitor progress, and achieve fitness goals with this comprehensive health app.",
        techStack: ["Flutter", "Hive", "Charts"],
        githubUrl: "https://github.com/johndeveloper/fitness-tracker",
        liveUrl: "https://fitness-tracker-demo.app",
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Weather App",
        description: "Beautiful weather application with detailed forecasts, location-based updates, and weather alerts.",
        techStack: ["Flutter", "OpenWeather API", "Geolocator"],
        githubUrl: "https://github.com/johndeveloper/weather-app",
        liveUrl: "https://weather-demo.app",
        imageUrl: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        createdAt: new Date(),
      },
    ];

    sampleProjects.forEach(project => {
      this.projects.set(project.id, project);
    });

    // Sample skills
    const sampleSkills: Skill[] = [
      // Mobile Development
      { id: randomUUID(), category: "Mobile Development", name: "Flutter", icon: "fas fa-mobile-alt" },
      { id: randomUUID(), category: "Mobile Development", name: "Dart", icon: "fas fa-mobile-alt" },
      { id: randomUUID(), category: "Mobile Development", name: "Android Studio", icon: "fas fa-mobile-alt" },
      { id: randomUUID(), category: "Mobile Development", name: "Xcode", icon: "fas fa-mobile-alt" },
      { id: randomUUID(), category: "Mobile Development", name: "BLoC Pattern", icon: "fas fa-mobile-alt" },
      { id: randomUUID(), category: "Mobile Development", name: "Provider", icon: "fas fa-mobile-alt" },
      
      // Backend & APIs
      { id: randomUUID(), category: "Backend & APIs", name: "Firebase", icon: "fas fa-server" },
      { id: randomUUID(), category: "Backend & APIs", name: "REST APIs", icon: "fas fa-server" },
      { id: randomUUID(), category: "Backend & APIs", name: "GraphQL", icon: "fas fa-server" },
      { id: randomUUID(), category: "Backend & APIs", name: "Node.js", icon: "fas fa-server" },
      { id: randomUUID(), category: "Backend & APIs", name: "Express", icon: "fas fa-server" },
      { id: randomUUID(), category: "Backend & APIs", name: "MongoDB", icon: "fas fa-server" },
      
      // Tools & Others
      { id: randomUUID(), category: "Tools & Others", name: "Git", icon: "fas fa-tools" },
      { id: randomUUID(), category: "Tools & Others", name: "Docker", icon: "fas fa-tools" },
      { id: randomUUID(), category: "Tools & Others", name: "VS Code", icon: "fas fa-tools" },
      { id: randomUUID(), category: "Tools & Others", name: "Figma", icon: "fas fa-tools" },
      { id: randomUUID(), category: "Tools & Others", name: "Postman", icon: "fas fa-tools" },
      { id: randomUUID(), category: "Tools & Others", name: "CI/CD", icon: "fas fa-tools" },
      
      // Programming
      { id: randomUUID(), category: "Programming", name: "Dart", icon: "fas fa-code" },
      { id: randomUUID(), category: "Programming", name: "JavaScript", icon: "fas fa-code" },
      { id: randomUUID(), category: "Programming", name: "TypeScript", icon: "fas fa-code" },
      { id: randomUUID(), category: "Programming", name: "Python", icon: "fas fa-code" },
      { id: randomUUID(), category: "Programming", name: "Java", icon: "fas fa-code" },
      { id: randomUUID(), category: "Programming", name: "Kotlin", icon: "fas fa-code" },
      
      // Databases
      { id: randomUUID(), category: "Databases", name: "Firestore", icon: "fas fa-database" },
      { id: randomUUID(), category: "Databases", name: "SQLite", icon: "fas fa-database" },
      { id: randomUUID(), category: "Databases", name: "Hive", icon: "fas fa-database" },
      { id: randomUUID(), category: "Databases", name: "MySQL", icon: "fas fa-database" },
      { id: randomUUID(), category: "Databases", name: "PostgreSQL", icon: "fas fa-database" },
      { id: randomUUID(), category: "Databases", name: "Redis", icon: "fas fa-database" },
      
      // Design & UX
      { id: randomUUID(), category: "Design & UX", name: "Material Design", icon: "fas fa-palette" },
      { id: randomUUID(), category: "Design & UX", name: "Cupertino", icon: "fas fa-palette" },
      { id: randomUUID(), category: "Design & UX", name: "UI/UX Design", icon: "fas fa-palette" },
      { id: randomUUID(), category: "Design & UX", name: "Responsive Design", icon: "fas fa-palette" },
      { id: randomUUID(), category: "Design & UX", name: "Accessibility", icon: "fas fa-palette" },
      { id: randomUUID(), category: "Design & UX", name: "Animation", icon: "fas fa-palette" },
    ];

    sampleSkills.forEach(skill => {
      this.skills.set(skill.id, skill);
    });
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort((a, b) => 
      new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime()
    );
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async getSkillsByCategory(): Promise<Record<string, Skill[]>> {
    const skills = Array.from(this.skills.values());
    const grouped: Record<string, Skill[]> = {};
    
    skills.forEach(skill => {
      if (!grouped[skill.category]) {
        grouped[skill.category] = [];
      }
      grouped[skill.category].push(skill);
    });
    
    return grouped;
  }

  async createSkill(insertSkill: InsertSkill): Promise<Skill> {
    const id = randomUUID();
    const skill: Skill = {
      ...insertSkill,
      id,
      icon: insertSkill.icon || null,
    };
    this.skills.set(id, skill);
    return skill;
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }
}

export const storage = new MemStorage();
