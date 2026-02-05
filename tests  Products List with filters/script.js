
var products = [
  { title: "Phone", category: "electronics", price: 200, image: "https://via.placeholder.com/200" },
  { title: "Laptop", category: "electronics", price: 900, image: "https://via.placeholder.com/200" },
  { title: "T-Shirt", category: "clothes", price: 30, image: "https://via.placeholder.com/200" },
  { title: "Jeans", category: "clothes", price: 60, image: "https://via.placeholder.com/200" },
  { title: "Headphones", category: "electronics", price: 50, image: "https://via.placeholder.com/200" },
  { title: "Jacket", category: "clothes", price: 120, image: "https://via.placeholder.com/200" },
  { title: "Camera", category: "electronics", price: 500, image: "https://via.placeholder.com/200" },
  { title: "Shoes", category: "clothes", price: 80, image: "https://via.placeholder.com/200" }
];

var currentPage = 1;
var pageSize = 4;


var categoryFilter = document.getElementById("categoryFilter");
var priceFilter = document.getElementById("priceFilter");
var grid = document.getElementById("productsGrid");
var prevBtn = document.getElementById("prevBtn");
var nextBtn = document.getElementById("nextBtn");
var pageInfo = document.getElementById("pageInfo");


function showProducts() {
  var filtered = [];

 
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var ok = true;

    if (categoryFilter.value !== "" && p.category !== categoryFilter.value) {
      ok = false;
    }

    if (priceFilter.value !== "") {
      var parts = priceFilter.value.split("-");
      var min = Number(parts[0]);
      var max = Number(parts[1]);

      if (max) {
        if (p.price < min || p.price > max) ok = false;
      } else {
        if (p.price < min) ok = false;
      }
    }

    if (ok) filtered.push(p);
  }

  
  var totalPages = Math.ceil(filtered.length / pageSize);
  var start = (currentPage - 1) * pageSize;
  var end = start + pageSize;

  grid.innerHTML = "";

  
  for (var j = start; j < end && j < filtered.length; j++) {
    grid.innerHTML += `
      <div class="card">
        <img src="${filtered[j].image}">
        <h3>${filtered[j].title}</h3>
        <p>$${filtered[j].price}</p>
      </div>
    `;
  }

  if (filtered.length === 0) {
    grid.innerHTML = "<p>Ապրանքներ չեն գտնվել</p>";
  }

  pageInfo.innerText = currentPage + " / " + (totalPages || 1);
  prevBtn.disabled = currentPage === 1;
  nextBtn.disabled = currentPage === totalPages;
}


categoryFilter.onchange = function () {
  currentPage = 1;
  showProducts();
};

priceFilter.onchange = function () {
  currentPage = 1;
  showProducts();
};

prevBtn.onclick = function () {
  currentPage--;
  showProducts();
};

nextBtn.onclick = function () {
  currentPage++;
  showProducts();
};


showProducts();

