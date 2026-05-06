// ## 2114. Maximum Number of Words Found in Sentences

// Description:
// >
// A `sentence` is a list of `words` that are separated by a single space with no leading or trailing spaces.
// You are given an array of strings `sentences`, where each `sentences[i]` represents a single sentence.
// Return the maximum number of words that appear in a single sentence.

// ```jsx
// /**
//  * @param {string[]} sentences
//  * @return {number}
//  */
// export const mostWordsFound = function (sentences) {

// };
// ```

export function mostWordsFound(setences: any[]): number {
  // Filter string array
  if (setences.every((s) => typeof s !== "string")) return 0;
  let max = 0;

  setences.forEach((s) => {
    // Trim leading & trailing spaces
    const trimed = s.trim();
    // Split space between words
    const sSplited = trimed.split(" ");
    // FIlter spaces before
    const filtered = sSplited.filter(Boolean);
    // Binding max
    if (filtered.length > max) {
      max = filtered.length;
    }
  });

  return max;
}
