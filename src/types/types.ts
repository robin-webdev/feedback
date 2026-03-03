export type FormState = "closed" | "open" | "submitted" | "closing";
export type Category = "bug" | "feature" | "general" | "praise";

export interface Inputs {
  name: string;
  email: string;
  category: Category;
  rating: number;
  feedback: string;
  submit?: string;
}

export interface Submission {
  id: number;
  name: string;
  email: string;
  feedback: string;
  category: string;
  rating: number;
  submitted_at: string;
}
