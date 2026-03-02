// 3 SUM 
// Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.

// Notice that the solution set must not contain duplicate triplets.

 

// Example 1:

// Input: nums = [-1,0,1,2,-1,-4]
// Output: [[-1,-1,2],[-1,0,1]]



// SMAE AS TWO  POINTER WE HAVE TO THINK LIKE THAT 
#include<iostream>
#include<algorithm>
using namespace std;

int main()
{
    int n;
    cin >> n;

    int arr[n];
    for(int i = 0; i < n; i++){
        cin >> arr[i];
    }

    sort(arr, arr+n);

    for(int i = 0; i < n-2; i++){

        // skip duplicate i
        if(i > 0 && arr[i] == arr[i-1]) continue;

        int left = i + 1;
        int right = n - 1;

        while(left < right){

            int total = arr[i] + arr[left] + arr[right];

            if(total == 0){
                cout << arr[i] << "," 
                     << arr[left] << "," 
                     << arr[right] << endl;

                // skip duplicates
                while(left < right && arr[left] == arr[left+1]) left++;
                while(left < right && arr[right] == arr[right-1]) right--;

                left++;
                right--;
            }
            else if(total < 0){
                left++;
            }
            else{
                right--;
            }
        }
    }

    return 0;
}