class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

     clearStringOfNonAlphaNumerals(str){
        return str.replace(/[^a-zA-Z0-9]/g, '');
    }


    isPalindrome(s) {
    const clearedString = this.clearStringOfNonAlphaNumerals(s);
    console.log(clearedString,"clearedString")
    if(clearedString === "") return true
     let startPointer = 0;
     let endPointer = clearedString.length-1;
     while(startPointer < endPointer){
        const startingWord = clearedString[startPointer].toLowerCase()
        console.log(startingWord)
        const endWord = clearedString[endPointer].toLowerCase()
        console.log(endWord)
        if(startingWord!== endWord){
            return false
        }
        startPointer++;
        endPointer--;
     }
     return true
    }
    
    isValidChar(char){
        return /[a-zA-Z0-9]/.test(c)
    }

   
}
