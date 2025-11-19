export interface Principle {
  id: string;
  title: string;
  description: string;
  category: 'dev' | 'devops' | 'cloud' | 'iac' | 'cybersec';
  impact: 'high' | 'medium' | 'low';
  icon: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
}
