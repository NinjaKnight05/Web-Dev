# class Solution:
#     def isPalindrome(self, x: int) -> bool:
#         self.x = x
#         if str(x)== str(x)[::-1]:
#             return True
#         else:
#             return False
# r = Solution()
# r.isPalindrome(121)

# class Solution:
#     def twoSum(self, nums: list[int], target: int) -> list[int]:
#         self.nums = nums
#         self.target = target


# r = Solution()
# r.twoSum([1,2,3],4)

# l1 = [1,2,3]
# l2 = [38,4,5]
# scam = sorted(l1+l2)
# print(scam)

        
class Solution:
    def mergeTwoLists(self, list1: list, list2: list) -> list:
        res = sorted(list1+list2)
        print(res)
r = Solution()
r.mergeTwoLists([1,2,4],[3,6,7])


       