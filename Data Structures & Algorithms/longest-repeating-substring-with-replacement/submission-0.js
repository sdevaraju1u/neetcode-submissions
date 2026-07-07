class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */

    
    characterReplacement(s, k) {
  let leftPointer = 0;
  let rightPointer = 0;
  let maxFreq = 0;
  let countMap = new Map();
  let best = 0;

  while (rightPointer < s.length) {
    let letter = s[rightPointer];
    countMap.set(letter, (countMap.get(letter) || 0) + 1);
    maxFreq = Math.max(maxFreq, countMap.get(letter));

    // recompute window length as left moves
    while ((rightPointer - leftPointer + 1) - maxFreq > k) {
      let leftLetter = s[leftPointer];
      countMap.set(leftLetter, countMap.get(leftLetter) - 1);
      leftPointer++;
    }

    best = Math.max(best, rightPointer - leftPointer + 1);
    rightPointer++;
  }

  return best;
}

}
