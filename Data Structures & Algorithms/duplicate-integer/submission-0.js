class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let result = {}

        for(let i = 0; i < nums.length; i++) {
            if(result[nums[i]]) return true
            else result[nums[i]] = true
        }
        return false
    }
}
