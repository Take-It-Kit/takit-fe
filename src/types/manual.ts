export const TASK_CATEGORIES = ["청소", "행사", "정리방법"] as const;
export const RECIPE_CATEGORIES = ["커피", "베이스", "크림", "청", "칵테일", "에이드"] as const;

export type TaskCategory = (typeof TASK_CATEGORIES)[number];
export type RecipeCategory = (typeof RECIPE_CATEGORIES)[number];

export type ManualStep = {
  id: number;
  content: string;
  images?: number[];
};

export type Task = {
  id: number;
  title: string;
  path: string;
  time: string;
  category: TaskCategory;
  steps: ManualStep[];
  unread?: boolean;
};

export type Recipe = {
  id: number;
  title: string;
  time: string;
  category: RecipeCategory;
  steps: ManualStep[];
  thumbnailImage?: number;
};
