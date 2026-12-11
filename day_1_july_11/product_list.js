// fetch product data from API and display on the screen
async function fetchProducts() {
  // To make use of await, we need to use async in the function, else we can't use async and this is syntantical rule.
  // 'await' expressions are only allowed within async functions and at the top levels of modules.
  // await is pre-defined Javascript keyword which is being used to resolve this promise fetch("https://fakestoreapi.com/products") the response from APIs.
  // fetch function consume specific time to fethc the response from API.
  // purpose of await is to wait untill fetch function fetch the response from API
  // If we don't write await, the response will undefined.
  let response = await fetch("https://fakestoreapi.com/products");
  let productArray = await response.json();
  console.log(productArray);
  // Option1: Use querySelector when row as in div class
  // let row = document.querySelector(".row");
  // let row = document.querySelector("#myProductsRow");

  // What is the purpose of document.querySelector(".row");
  // the API response contains 20 elements in forms of div and these all are dynamically generated.
  // these 20 divs response are located in static divs whose bootstrap class name is row
  // Now the purpose of document.querySelector(".row") is generate or fetch the response in form of div and
  // insert in class whose class name is row

  // Option2: Use getElementById when row as in div id instead of div class
  let row = document.getElementById("myProductsRow");
  for (let product of productArray) {
    row.innerHTML =
      row.innerHTML +
      `
            <div class="col-sm-3 mb-2">
                <div class="card">
                    <img class="card-img-top" src="${product.image}" alt="Card image cap" style="height:250px">
                    <div class="card-body text-center">
                        <h5 class="card-title">Category: ${product.category}</h5>
                        <!-- If the text is long and if we want to make it short, we can use text-truncate -->
                        <p class="card-text text-truncate">Title: ${product.title}</p>
                        <p class="card-text text-truncate">Description: ${product.description}</p>
                        <p class="card-text">Price: ${product.price}</p>
                        <p class="card-text">Rate: ${product.rating.rate}</p>
                        <a href="#" class="btn btn-primary">Buy Now</a>
                    </div>
                </div>
            </div>
            `;
  }
}
fetchProducts();
