/**
 * @param {string} s
 * @return {string}
 */

var longestNiceSubstring = function(s) {
    let n = s.length;
    let ans = "";

    for (let left = 0; left < n; left++) {
        let freq = new Array(123).fill(0);

        for (let right = left; right < n; right++) {
            let ch = s.charCodeAt(right);
            freq[ch]++;

            if (isNice(freq)) {
                let length = right - left + 1;

                if (ans.length < length) {
                    ans = s.substring(left, right + 1);
                }
            }
        }
    }

    return ans;
};

function isNice(freq) {
    for (let i = 0; i < 123; i++) {
        if (freq[i] > 0) {
            let ch = i;
            let opposite;

            if (ch >= 97 && ch <= 122) {
                opposite = ch - 32;
            } 
            else if (ch >= 65 && ch <= 90) {
                opposite = ch + 32;
            } 
            else {
                continue;
            }

            if (freq[opposite] === 0) {
                return false;
            }
        }
    }

    return true;
}
