import AsyncStorage from "@react-native-async-storage/async-storage";
import { Difficulty } from "../types/Card";

export interface BestScore {
    moves: number;
    seconds: number;
}

const getKey = (difficulty: Difficulty) =>
    `best-score-${difficulty}`;

export async function getBestScore(
    difficulty: Difficulty
): Promise<BestScore | null> {
    try {
        const value = await AsyncStorage.getItem(getKey(difficulty));

        if (!value) {
            return null;
        }

        return JSON.parse(value);
    } catch {
        return null;
    }
}

export async function saveBestScore(
    difficulty: Difficulty,
    score: BestScore
) {
    try {
        await AsyncStorage.setItem(
            getKey(difficulty),
            JSON.stringify(score)
        );
    } catch { }
}

export async function updateBestScore(
    difficulty: Difficulty,
    moves: number,
    seconds: number
): Promise<boolean> {
    const current = await getBestScore(difficulty);

    if (!current) {
        await saveBestScore(difficulty, {
            moves,
            seconds,
        });

        return true;
    }

    const better =
        moves < current.moves ||
        (moves === current.moves &&
            seconds < current.seconds);

    if (better) {
        await saveBestScore(difficulty, {
            moves,
            seconds,
        });
    }

    return better;
}