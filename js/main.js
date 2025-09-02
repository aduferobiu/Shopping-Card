document.addEventListener("DOMContentLoaded", () => {
  const totalElement = document.querySelector(".total");

  // Function to calculate and update total price
  function updateTotal() {
    let total = 0;
    const products = document.querySelectorAll(".card-body");
    products.forEach(product => {
      const unitPrice = parseFloat(product.querySelector(".unit-price").textContent.replace("$", ""));
      const quantity = parseInt(product.querySelector(".quantity").textContent);
      total += unitPrice * quantity;
    });
    totalElement.textContent = `${total} $`;
  }

  // Add event listeners for all products
  document.querySelectorAll(".card-body").forEach(product => {
    const plusBtn = product.querySelector(".fa-plus-circle");
    const minusBtn = product.querySelector(".fa-minus-circle");
    const trashBtn = product.querySelector(".fa-trash-alt");
    const heartBtn = product.querySelector(".fa-heart");
    const quantityElement = product.querySelector(".quantity");

    // Increase quantity
    plusBtn.addEventListener("click", () => {
      let qty = parseInt(quantityElement.textContent);
      quantityElement.textContent = qty + 1;
      updateTotal();
    });

    // Decrease quantity
    minusBtn.addEventListener("click", () => {
      let qty = parseInt(quantityElement.textContent);
      if (qty > 0) {
        quantityElement.textContent = qty - 1;
        updateTotal();
      }
    });

    // Delete product
    trashBtn.addEventListener("click", () => {
      product.remove();
      updateTotal();
    });

    // Like product (toggle red)
    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("text-danger"); // Bootstrap "red"
    });
  });

  // Initial total
  updateTotal();
});
