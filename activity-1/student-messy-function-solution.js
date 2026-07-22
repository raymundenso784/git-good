/**
 * SIMPLE ANSWER KEY
 *
 * 1. Unclear names
 *    - doStuff, x, y, and z do not clearly explain their purpose.
 *
 * 2. Duplicate condition
 *    - x.active === true is checked twice.
 *
 * 3. Hard-coded value
 *    - 150 is written directly inside the function.
 *
 * 4. Missing validation
 *    - The function does not check if y is a valid number.
 *
 * 5. Unnecessary nesting
 *    - Too many if statements are placed inside each other.
 */


/**
 * SIMPLE CLEANER VERSION
 *
 * This version only calculates and returns the total.
 */

const SERVICE_FEE = 150;

function calculateTotal(customer, amount) {
  // Stop early if the customer is missing or inactive.
  if (!customer || customer.active !== true) {
    return 0;
  }

  // Check if the amount is a valid number.
  if (typeof amount !== "number" || amount < 0) {
    return 0;
  }

  return amount + SERVICE_FEE;
}

// Example:
const total = calculateTotal(
  { name: "Ana", active: true },
  1000
);

console.log("Total: ₱" + total);
