import * as Speech from 'expo-speech';

export function speakLetter(letter: string): void {
  Speech.speak(`Draw the letter ${letter}`, { rate: 0.95 });
}

export function speakFeedback(correct: boolean, letter: string): void {
  if (correct) {
    Speech.speak(`Great job! That is letter ${letter}.`, { rate: 1 });
  } else {
    Speech.speak(`Nice try! Let's try again.`, { rate: 1 });
  }
}
