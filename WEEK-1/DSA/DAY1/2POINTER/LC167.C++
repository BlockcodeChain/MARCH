// // Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number. Let these two numbers be numbers[index1] and numbers[index2] where 1 <= index1 < index2 <= numbers.length.

// Return the indices of the two numbers index1 and index2, each incremented by one, as an integer array [index1, index2] of length 2.

// The tests are generated such that there is exactly one solution. You may not use the same element twice.

// Your solution must use only constant extra space.

 

// Example 1: 

// Input: numbers = [2,7,11,15], target = 9
// Output: [1,2]

// 2 sum if input array is sorted 
//  array->sorted->2 pointer  

#include<iostream>
using namespace std;
int main()
{
    int n;
    cin>>n;
    int arr[n];
    for(int i=0;i<n;i++){
        cin>>arr[i];
    }
//    main code start 
int target;
cout<<"Enter target:";
cin>>target;
int start=0,end=n-1;
int sum=0;
while(end>start){
    sum=arr[start]+arr[end];
    if(sum==target){
        // return (start+1,end+1);
        cout<<start+1<<","<<end+1;
        break;
    }
    else if(sum<target) start++;
    else end--;
}

}