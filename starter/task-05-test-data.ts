/**
 * Завдання 5 / Task 5: Місток до Playwright — типізовані тестові дані
 *                      / Bridge to Playwright — typed test data
 *
 * UA:
 * 1. Додайте явний тип до масиву testCases нижче. Кожен елемент має числовий
 *    ідентифікатор, назву та статус, який може приймати лише три конкретні
 *    значення: passed, failed, skipped.
 * 2. Реалізуйте функцію countByStatus, яка приймає масив тест-кейсів і статус,
 *    та повертає кількість кейсів із цим статусом.
 *
 * Примітка: Playwright тут не імпортується — це підготовка типізованих даних
 * для наступних тем курсу.
 *
 * EN:
 * 1. Add an explicit type to the testCases array below. Each element has a
 *    numeric identifier, a name, and a status that can only be one of three
 *    specific values: passed, failed, skipped.
 * 2. Implement the countByStatus function, which takes an array of test cases
 *    and a status, and returns the count of cases with that status.
 *
 * Note: Playwright is not imported here — this is preparation of typed data
 * for the upcoming topics in the course.
 *
 * Критерії / Criteria:
 * - testCases має явний або коректно виведений тип, без any
 *   / testCases has an explicit or correctly inferred type, no any
 * - countByStatus має типи параметрів і тип повернення, повертає правильний результат
 *   / countByStatus has typed parameters and return type, returns the correct result
 */

// TODO: додай тип / add a type
export type status = "passed" | "failed" | "skipped"
export const testCases: {id : number, name: string, status: status}[] = [
  { id: 1, name: "Login with valid credentials", status: "passed"},
  { id: 2, name: "Login with invalid password", status: "failed" },
  { id: 3, name: "Logout from dashboard", status: "passed" },
  { id: 4, name: "Reset password flow", status: "skipped" },
];
 
export function countByStatus(cases: {id: number, status: status}[], status: status): number {
  let number: number = 0
  for (let i = 0; i < cases.length; i++){
    number = cases[i].status === status ? number = number + 1 : number = number + 0
  }
  return number;
}

export {};
