import{test,expect} from '@playwright/test'

test("Group1 - Testcase1", async()=>
{
console.log("Hai Iam TestCase1 - Group1");

})

test ("Group1 -Test case2", async()=>
{
    console.log("Hai Iam Testcase2 - Group1");

})

test("Group1 - Testcase3", async()=>
{
    console.log("Hai Iam Testcase - Group1");

})
test("Group2 - Testcase1", async()=>
{
    console.log("Hai Iam Tescase1 - Group2");

})
test("Group2 -Testcase2", async()=>
{
   console.log("Hai Iam Tescase2 - Group2");

})

test.skip("Group2 -Testcase3", async()=>
{
    console.log("Hai Iam Tescase3 - Group2");

})

test.fixme("Group2 - Testcase4", async()=>
{
    console.log("Hai Iam Testcase4 - Group2");

})
 
test.fixme("Group2 - Testcase5", async()=>
{
    console.log("Hai Iam Testcase5 - Group2");

})

test.fail("Group2 - Testcase6", async()=>
{
    console.log("Hai Iam Testcase6 - Group2");

})