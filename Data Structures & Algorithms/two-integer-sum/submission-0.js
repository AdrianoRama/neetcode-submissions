class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
    const map = {};

    for (let i = 0; i < nums.length; i++) {
        const permanent = target - nums[i];

        if (map[permanent] !== undefined) {
            return [map[permanent], i];
        }

        map[nums[i]] = i;
    }
}
}
