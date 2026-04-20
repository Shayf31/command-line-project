// Create a program that translates English text to Pig Latin.

// Requirements:

// The program should take an English phrase as an input from process.argv.
// Convert each word to Pig Latin:
// If a word starts with a consonant and a vowel, put the first letter of the word at the end of the word and add "ay."
// Example: Happy = appyh + ay = appyhay
// If a word starts with two consonants move the two consonants to the end of the word and add "ay."
// Example: Child = Ildch + ay = Ildchay
// If a word starts with a vowel add the word "way" at the end of the word.
// Example: Awesome = Awesome +way = Awesomeway
// Output the translated phrase to the console.

// Get full phrase from command line
//Slice)2) gets rid of 1st + 2nd file name + node
//join from two words into a single string
const input = process.argv.slice(2).join(" ");

// input → split → words array → process each word → join back

// Check if input exists and //define vowels
if (!input) {
  console.log("Please provide a phrase");
} else {
  const vowels = ["a", "e", "i", "o", "u"];

  //split sentences into array of words - look for spaces
  const words = input.split(" ");

  //run iterations for each word + lowercase
  const translated = words.map((word) => {
    const lowercaseWord = word.toLowerCase();

    // Check if word starts with vowel return word + "way"
    if (vowels.includes(lowercaseWord[0])) {
      return word + "way";
    }

    // Starts with two consonants - check if first letter is not a vowel and second letter
    if (
      !vowels.includes(lowercaseWord[0]) &&
      !vowels.includes(lowercaseWord[1])
    ) {
      return word.slice(2) + word.slice(0, 2) + "ay";
    }
    // Take the first 2 letters, move them to the end, then add "ay"

    // Starts with one consonant
    return word.slice(1) + word[0] + "ay";
  });

  //Join the words back together
  console.log(translated.join(" "));
}
