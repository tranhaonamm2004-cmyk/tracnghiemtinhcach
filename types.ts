
export interface Question {
  text: string;
  options: [
    { text: string; type: keyof Scores },
    { text: string; type: keyof Scores }
  ];
}

export interface Scores {
  E: number; // Extraversion
  I: number; // Introversion
  S: number; // Sensing
  N: number; // Intuition
  T: number; // Thinking
  F: number; // Feeling
  J: number; // Judging
  P: number; // Perceiving
}
