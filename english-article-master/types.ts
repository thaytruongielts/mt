export interface Question {
  id: number;
  segments: string[]; // Text parts surrounding the blanks
  answers: string[]; // Correct answers for each blank
  explanations: string[]; // Explanation for each blank
}

export interface Section {
  id: string;
  title: string;
  subtitle?: string;
  instruction: string;
  questions: Question[];
  isParagraph?: boolean; // Special flag for Part 5 to render as a block
}

export interface UserAnswers {
  [sectionId: string]: {
    [questionId: number]: {
      [blankIndex: number]: string;
    };
  };
}
