export interface Rumor {
  id: string;
  title: string;
  date: string;
  source: string;
  platform: "Facebook" | "TikTok" | "Twitter" | "YouTube" | "Blogs";
  author: string;
  credibilityScore: number;
  status: "pending" | "verified" | "false";
  content: string;
  justification?: string;
  sources?: string[];
  verificationHistory?: VerificationEntry[];
}

export interface VerificationEntry {
  date: string;
  action: string;
  user: string;
  notes: string;
}

export interface CreativeProject {
  id: string;
  rumorId: string;
  rumorTitle: string;
  status: "writing" | "filming" | "editing" | "published";
  assignedTo: string;
  description: string;
  moralLesson: string;
  createdAt: string;
  updatedAt: string;
}
