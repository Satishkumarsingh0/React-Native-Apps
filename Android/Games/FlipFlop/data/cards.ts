import {
    CardType,
    Difficulty,
    DIFFICULTY_CONFIG,
} from "../types/Card";

import { shuffle } from "../utils/shuffle";

/**
 * We need at least 18 unique emojis because
 * Hard mode uses 18 pairs (36 cards).
 */
const EMOJIS = [
    "🍎",
    "🍌",
    "🍇",
    "🍉",
    "🍓",
    "🍒",
    "🍍",
    "🥝",
    "🍋",
    "🐶",
    "🐱",
    "🐼",
    "🐵",
    "🐸",
    "🦊",
    "🐻",
    "🚗",
    "🚀",
];

/**
 * Creates a new shuffled deck based on difficulty.
 */
export function createCards(
    difficulty: Difficulty
): CardType[] {
    const { pairs } = DIFFICULTY_CONFIG[difficulty];

    const cards: CardType[] = [];

    let id = 1;

    for (let i = 0; i < pairs; i++) {
        // First card
        cards.push({
            id: id++,
            emoji: EMOJIS[i],
            flipped: false,
            matched: false,
        });

        // Matching card
        cards.push({
            id: id++,
            emoji: EMOJIS[i],
            flipped: false,
            matched: false,
        });
    }

    return shuffle(cards);
}

/**
 * Returns board configuration for the selected difficulty.
 */
export function getBoardConfig(
    difficulty: Difficulty
) {
    return DIFFICULTY_CONFIG[difficulty];
}