export type LessonAppendix = {
  content: string;
  link?: string | null;
};

export type Lesson = {
  id: number;
  name: string;
  description: string;
  link: string;
  slug: string;
  appendix_set: LessonAppendix[];
  unit?: number | string;
};

export type Unit = {
  name: string;
  id: number;
  grade: number;
  lessons: Lesson[];
};

export type ActivationCode = {
  id: number;
  lesson: string;
  unit?: string;
  code: string;
  for_lesson: boolean;
  is_used: boolean;
  url: string;
};
