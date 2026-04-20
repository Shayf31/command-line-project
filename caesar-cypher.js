let phrase = process.argv[2];
let shift = Number(process.argv[3]);

let alphabet = "abcdefghijklmnopqrstuvwxyz";
let result = "";

// Loop through phrase input and get current character
for (let i = 0; i < phrase.length; i++) {
  let char = phrase[i];

  // find the position of the letter in the alphabet 1-25
  let index = alphabet.indexOf(char);

  // shift and wrap (% 26 to kee[ number between 0 and 25]
  let newIndex = (index + shift) % 26;

  // get the new letter
  let newChar = alphabet[newIndex];

  //  Biild result
  result += newChar;
}

console.log(result);
