
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'Security' | 'Languages' | 'Concepts';
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
