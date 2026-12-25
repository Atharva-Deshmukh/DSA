/* 239. Sliding Window Maximum

For each sliding window of size k in a subarray, return max for each window 

Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]

Explanation: 
Window position                Max
---------------               -----
 0  1   2   3  4  5  6  7
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7


Input: nums = [1], k = 1
Output: [1]
 
Constraints:
    1 <= nums.length <= 10^5
    -104 <= nums[i] <= 10^4
    1 <= k <= nums.length


                                            Brute Force:
                                            ------------

Simply keep sliding the window, and for each widow, calculate the max and store in the answer

TC: get max value for each window = O(n * k)
SC: no of windows = O(n) for answer

                                            OPTIMISATION
                                            ------------

- The queue will only have elements for the current window, so q.size <= k only
- Also, store the indices only in queue, because we need to know the position of the element
  to determine if its in the window or not

Logic: Maintain a deque of indices in decreasing order of their corresponding values.
- Remove indices from the front that are outside the current window.
- Remove indices from the back whose values are <= to the current element.
- Insert the current index at the back.
- Use the front index to obtain the maximum of each complete window.

    For i from 0 to n-1:

        1. Remove indices that are out of window:
            while deque not empty AND deque.front() <= i - k:
                pop_front()

        2. Maintain decreasing order in the deque:
            while deque not empty AND nums[deque.rear()] <= nums[i]:
                pop_rear()

        3. Push current index i

        4. If i >= k-1:
            answer.push(nums[deque.front()])

Dry run: nums = [1, 3, -1, -3, 5, 3, 6, 7], k = 3
    Deque holds indices (values in brackets). Front = max of window.

    i=0 (1):  push 0                          deque [0]       (1)
    i=1 (3):  1 < 3, pop 0; push 1            deque [1]       (3)
    i=2 (-1): push 2                          deque [1,2]     (3,-1)        ans 3
    i=3 (-3): push 3                          deque [1,2,3]   (3,-1,-3)     ans 3
    i=4 (5):  index 1 out of window, pop front
              pop 3 and 2 (smaller), push 4   deque [4]       (5)           ans 5
    i=5 (3):  push 5                          deque [4,5]     (5,3)         ans 5
    i=6 (6):  pop 5 and 4 (smaller), push 6   deque [6]       (6)           ans 6
    i=7 (7):  pop 6 (smaller), push 7         deque [7]       (7)           ans 7

    Result: [3, 3, 5, 5, 6, 7]

TC: O(n) for iteration
SC: O(n) for answer + O(k) for dequeue */

class myDeQueue {
    public queue: number[];
    private currentSize: number;

    constructor() {
        this.currentSize = 0;
        this.queue = [];
    }

    public enqueueFront(element: number) {
       this.queue.unshift(element);
       this.currentSize++;
    }

    public enqueueRear(element: number) {
        this.queue[this.currentSize] = element;
        this.currentSize++;
    }

    public dequeueFront() {
        if(this.currentSize === 1) {
            this.currentSize--;
            this.queue.length = this.currentSize;
        }
        else if((!this.isEmpty()) && (this.currentSize > 1)) {

            /* shift every element to left by 1 */
            for (let i = 1; i < this.currentSize; i++) {
                if ((i - 1) >= 0) this.queue[i - 1] = this.queue[i];
            }

            this.currentSize--;
            this.queue.length = this.currentSize;
        }
    }

    public dequeueRear() {
        if (!this.isEmpty()) { this.queue.pop(); this.currentSize--; }
    }

    public displayQueue() {
        return this.queue;
    }

    public getFront() {
        if(!this.isEmpty()) return this.queue[0];
    }
    
    public getRear() {
        if(!this.isEmpty()) return this.queue[this.currentSize - 1];
    }

    public isEmpty() {
        return (this.currentSize === 0)? true: false;
    }
};

function maxSlidingWindow(a: number[], k: number): number[] {
    const n: number = a.length;

    if((n === 1) && (k === 1)) return a;
    if(n === k) return [Math.max(...a)];

    let dq = new myDeQueue();
    let ans: number[] = [];

    for(let i = 0; i < n; i++) {

        /* Remove those indices from the queue that are not the part of the current window */
        if((!dq.isEmpty()) && (dq.getFront()! <= (i - k))) dq.dequeueFront();

        /* Keep the queue monotonic: q.front() always has max ele's index*/
        while((!dq.isEmpty()) && (a[dq.getRear()!] <= a[i])) dq.dequeueRear();

        /* Push the current element index in the dequeue */
        dq.enqueueRear(i);

        /* Check if we reached the first window, then start popping, 
           After the first window is reached each iteration will modify the current window and hence deque
        */
        if((!dq.isEmpty()) && (i >= (k - 1))) ans.push(a[dq.getFront()!]);
    }

    return ans;
};