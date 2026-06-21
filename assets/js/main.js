function readCart() {
  try {
    return JSON.parse(localStorage.getItem("xiv_cart") || "[]");
  } catch (e) {
    return [];
  }
}

function saveCart(list) {
  localStorage.setItem("xiv_cart", JSON.stringify(list));
}

document.addEventListener("click", function (event) {
  var btn = event.target.closest("[data-open]");
  if (!btn) {
    return;
  }
  var page = btn.getAttribute("data-open");
  if (!page) {
    return;
  }
  setTimeout(function () {
    location.href = page;
  }, 120);
});

function money(n) {
  return "$ " + n;
}

function starterCart() {
  return [
    { name: "Full Sleeve Zipper", kind: "Cotton T Shirt", price: 99, qty: 1, size: "L", color: "Black", img: "images/black-clean.png" },
    { name: "Basic Slim Fit T-Shirt", kind: "Cotton T Shirt", price: 99, qty: 1, size: "L", color: "Black", img: "images/dreads-clean.png" }
  ];
}

function baseShop() {
  return {
    cart: readCart(),
    q: "",
    msg: "",
    get cartQty() {
      var total = 0;
      this.cart.forEach(function (item) {
        total = total + item.qty;
      });
      return total;
    },
    go(page) {
      location.href = page;
    },
    addAndGo(name, kind, price, img, page) {
      this.add(name, kind, price, img);
      location.href = page || "cart.html";
    },
    get cartSum() {
      var total = 0;
      this.cart.forEach(function (item) {
        total = total + item.price * item.qty;
      });
      return total;
    },
    add(name, kind, price, img) {
      var found = this.cart.find(function (item) {
        return item.name === name;
      });
      if (found) {
        found.qty = found.qty + 1;
      } else {
        this.cart.push({ name: name, kind: kind, price: price, qty: 1, size: "L", color: "Black", img: img });
      }
      saveCart(this.cart);
      this.msg = name + " added";
      var that = this;
      setTimeout(function () {
        that.msg = "";
      }, 1300);
    },
    inc(item) {
      item.qty = item.qty + 1;
      saveCart(this.cart);
    },
    dec(item) {
      item.qty = item.qty - 1;
      if (item.qty < 1) {
        this.remove(item);
      }
      saveCart(this.cart);
    },
    remove(item) {
      this.cart = this.cart.filter(function (row) {
        return row.name !== item.name;
      });
      saveCart(this.cart);
    },
    hasText(text) {
      var word = this.q.toLowerCase();
      return text.toLowerCase().indexOf(word) > -1;
    },
    money: money
  };
}

function homePage() {
  return baseShop();
}

function productsPage() {
  var data = baseShop();
  data.cat = "all";
  data.pick = function (cat) {
    this.cat = cat;
  };
  data.show = function (text, cat) {
    if (!this.hasText(text)) {
      return false;
    }
    if (this.cat === "all") {
      return true;
    }
    return this.cat === cat;
  };
  return data;
}

function itemPage() {
  var data = baseShop();
  data.active = "images/printed-black.png";
  data.size = "M";
  data.color = "black";
  data.pickImg = function (img) {
    this.active = img;
  };
  data.addCurrent = function () {
    this.add("Abstract Print Shirt", "Cotton T Shirt", 99, "images/printed-black.png");
    location.href = "cart.html";
  };
  return data;
}

function bagPage() {
  var data = baseShop();
  if (data.cart.length === 0) {
    data.cart = starterCart();
    saveCart(data.cart);
  }
  data.shipping = 10;
  data.blank = { name: "", kind: "", price: 0, qty: 0, size: "", color: "", img: "images/black-tee.png" };
  data.hasFirst = function () {
    return this.cart.length > 0;
  };
  data.hasSecond = function () {
    return this.cart.length > 1;
  };
  data.first = function () {
    return this.cart[0] || this.blank;
  };
  data.second = function () {
    return this.cart[1] || this.blank;
  };
  data.orderSub = function () {
    if (this.cart.length === 2) {
      if (this.cartQty === 2) {
        return 180;
      }
    }
    return this.cartSum;
  };
  data.orderTotal = function () {
    return this.orderSub() + this.shipping;
  };
  data.goCheckout = function () {
    location.href = "checkout.html";
  };
  return data;
}

function checkoutPage() {
  var data = bagPage();
  data.step = "info";
  data.nextStep = function () {
    this.step = "shipping";
  };
  return data;
}
