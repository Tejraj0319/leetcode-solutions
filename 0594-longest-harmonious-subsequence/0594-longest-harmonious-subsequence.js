/**
 * @param {number[]} nums
 * @return {number}
 */
var findLHS = function (nums) {
    nums.sort((a, b) => a - b);
    let left = 0;
    let maxLength = 0;
    for (let right = 0; right < nums.length; right++) {
        while (nums[right] - nums[left] > 1) {
            left++;
        }
        if (nums[right] - nums[left] === 1) {
            let length = right - left + 1;
            if(length > maxLength){
                maxLength = length;
            }
        }
    }
    return maxLength;
};