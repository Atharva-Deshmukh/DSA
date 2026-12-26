/* Longest Subarray With Sum K

Given an array arr[] of size n containing integers, the task is to find the 
length of the longest subarray having sum equal to the given value k.
Note: If there is no subarray with sum equal to k, return 0.

Input: arr[] = [10, 5, 2, 7, 1, -10], k = 15
Output: 6
Explanation: Subarrays with sum = 15 are [5, 2, 7, 1], [10, 5] and [10, 5, 2, 7, 1, -10]. 
The length of the longest subarray with a sum of 15 is 6.

Input: arr[] = [-5, 8, -14, 2, 4, 12], k = -5
Output: 5
Explanation: Only subarray with sum = 15 is [-5, 8, -14, 2, 4] of length 5.

Input: arr[] = [10, -10, 20, 30], k = 5
Output: 0
Explanation: No subarray with sum = 5 is present in arr[].

                                                BRUTE FORCE:
                                                -----------

- Generate all subarrays, whenver sum is k, update the longest length

                                SLIDING WINDOW (Only if all elements > 0)
                                -----------------------------------------

- If all elements are positive, only then its guaranteed that shrinking window reduces the sum, and expanding window
  increases the sum
                                
function lengthOfLongestSubarrayWithSumK(arr: number[], k: number): number {
    let left = 0;
    let sum = 0;
    let maxLen = -1;

    for (let right = 0; right < arr.length; right++) {
        sum += arr[right];

        while (sum > k) {
            sum -= arr[left];
            left++;
        }

        if (sum === k) {
            maxLen = Math.max(maxLen, right - left + 1);
        }
    }

    return maxLen;
}


                                                PREFIX SUM
                                                ----------

- Use to logic of Subarray with sum k with a slight change that the length of every subarray of sum k is stored
  and maxLen is updated */

function longestSubarrayWithSumK(a, k) {
    const n = a.length;

    let map = new Map();
    let ans = [];
    let currSum = 0;
    let maxLen = Number.MIN_SAFE_INTEGER;

    map.set(0, [-1]); // special case when targetSubarray starts from 0th index - we add imaginary index -1

    for (let i = 0; i < n; i++) {
        currSum += a[i];

        if (map.has(currSum - k)) {
            const indexArr = map.get(currSum - k);
            indexArr.forEach((mapIndex) => {

                /* Update the subarray length  */
                maxLen = Math.max(maxLen, (i - (mapIndex + 1) + 1)); // (right - left + 1)
                
                ans.push([mapIndex + 1, i]);
            });
        }

        if (!map.has(currSum)) map.set(currSum, [i]);
        else map.get(currSum)!.push(i);
    }

    return (maxLen === Number.MIN_SAFE_INTEGER) ? 0 : maxLen;
}

/* Optimisation, we don't need to store all the occurrences, we can store the earliest/first occurrence only

Earliest occurrence gives longest subarray

Lets understand it with k = 0 example

Suppose prefix sum repeats

Let’s say:
Index:      0   1   2   3   4   5
Array:      1  -1   3  -3   2  -2
Prefix:     1   0   3   0   2   0

Focus on prefix sum = 0

It appears at:

index 1, 3, 5

Possible subarrays with sum = 0
    (0 → 1) → length = 2
    (0 → 3) → length = 4
    (0 → 5) → length = 6 ✅ (maximum)

Key Observation

To maximize length:
    length = currentIndex - earliestIndex

So for index 5:
    Using index 1 → length = 4
    Using index 3 → length = 2
    Using index -1 → length = 6 ✅

👉 The earliest occurrence always gives longest length

*/

function findMaxLength(a: number[], k: number): number {
        const map = new Map(); // <prefixSum, firstIndex>
        let currSum = 0;
        let maxLen = 0;

        map.set(0, -1); // base case

        for (let i = 0; i < a.length; i++) {
            currSum += a[i];

            if (map.has(currSum - k)) {
                maxLen = Math.max(maxLen, i - (map.get(currSum - k) + 1) + 1);
            }

            // store only first occurrence
            if (!map.has(currSum)) map.set(currSum, i);
        }

        return maxLen;
};