import {test, expect} from '@playwright/test';

// npx playwright test grouping.spec.ts --grep Group1

test.beforeEach("before", () => {
    console.log("before");
})

test.beforeAll("before all", () => {
    console.log("beforeAll");
})

test.describe("Group1", async () => {
    test("test1", () => {
    console.log("test1");
})

test("test2", () => {
    console.log("test2");
})
})


test.describe("Group2", async () => {
test("test3", () => {
    console.log("test3");
})

test("test4", () => {
    console.log("test4");
})
})

test.afterEach("after", () => {
    console.log("after");
})

test.afterAll("after all", () => {
    console.log("afterAll");
})

// hooks - BeforeEach, AfterEach....