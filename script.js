// Task 1: User Profile Viewer (Optional Chaining + Nullish)

const user = {
  name: "Alex",
  address: {
    city: "Berlin"
  }
};

const name = user?.name;
const city = user?.address?.city;
const phone = user?.phone ?? "Not provided";

// display output
console.log(`Name: ${name}`);
console.log(`City: ${city}`);
console.log(`Phone: ${phone}`);



// Task 2: Login Status Message (Ternary Operator)

const isLoggedIn = false;
const isAdmin = false;

const loginMessage = isLoggedIn 
  ? (isAdmin ? "Welcome Admin" : "Welcome User") 
  : "Please log in";

console.log(loginMessage);



// Task 3: Product Price Checker (Nullish vs OR)

const product = { name: "Notebook", price: 20 };

const price = product.price ?? "Price not available";
console.log(`Price: ${price}`); 

const product2 = { name: "Pen", price: undefined };
const price2 = product2.price ?? "Price not available";
console.log(`Price: ${price2}`);



// Task 4: Fake API Call (Promises)

function fetchUser() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ name: "Sam", age: 22 });
      // reject("Error fetching user"); // Test error handling
    }, 2000);
  });
}

console.log("Loading...");
fetchUser()
  .then(user => console.log(`Name: ${user.name}`))
  .catch(err => console.error(err));



// Task 5: Promise with Condition (Resolve or Reject)

const hasMoney = true;

const buyCoffee = new Promise((resolve, reject) => {
  if (hasMoney) {
    resolve("Coffee bought");
  } else {
    reject("Not enough money");
  }
});

buyCoffee
  .then(message => console.log(message))
  .catch(error => console.error(error));