Interview Question
What type of copy does Spread Operator create?
let newObj = { ...oldObj };

Answer:

The spread operator creates a shallow copy, meaning top-level properties are copied, but nested objects and arrays still reference the same memory location.

let increaseSalOfEmpBy500 = employees.map((emp) => {
  return {
    ...emp,
    sal: emp.sal + 500
  };
});

If emp is:

{
  id: 1,
  name: "John",
  sal: 5000,
  address: {
    city: "Delhi"
  }
}

Then:
{
  ...emp,
  sal: 5500
}

creates a shallow copy.

So:

newEmp.address === emp.address

output: true

Quick Interview Rule
Copy        Type	            Top-Level Properties	Nested Objects
Shallow Copy	    New Copy            ✅	Shared Reference ❌
Deep Copy	        New Copy            ✅	New Copy ✅

Easy way to remember:
Shallow Copy = copy the house address.
Deep Copy = build a completely new house. 🏠
