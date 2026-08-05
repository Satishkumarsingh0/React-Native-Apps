export interface CardType {
    id: number;
    emoji: string;
    flipped: boolean;
    matched: boolean;
}

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface DifficultyConfig {
    difficulty: Difficulty;
    rows: number;
    columns: number;
    pairs: number;
}

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultyConfig> = {
    Easy: {
        difficulty: "Easy",
        rows: 4,
        columns: 4,
        pairs: 8,
    },

    Medium: {
        difficulty: "Medium",
        rows: 4,
        columns: 5,
        pairs: 10,
    },

    Hard: {
        difficulty: "Hard",
        rows: 6,
        columns: 6,
        pairs: 18,
    },
};