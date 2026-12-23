// DENNA RADEN OVANFÖR FETCHAR ALLA 194 PRODUKTER från API
const API_URL = 'https://dummyjson.com/products';

const getAllProducts = async () => {
  const res = await fetch(API_URL + "?limit=194");
  const products = await res.json();
  
  allProducts = products.products.filter(product => 
    selectedProductIds.includes(product.id)
  );
  
  console.table(allProducts, ["id", "title", "category"]);
  console.log(allProducts.length);
  renderProducts(allProducts); // SKICKAR UTVALDA PRODUKTER TILL RENDERINGSFUNKTIONEN
};


//---------------------------------------------------

// 1. DOM-REFERENSER - KOPPLING TILL HTML

// DENA RADEN HÄMTAR HTML-ELEMENTET DÄR VÅRA PRODUKTER SKA VISAS.
const productList = document.getElementById("product-list");

// HÄR HÄMTAR VI KATEGORIMENYN SOM ANVÄNDAS FÖR ATT FILTRERA PRODUKTERNA I MOBILVERSIONEN.
const categoryFilter = document.getElementById("category-filter");

// HÄR HÄMTAR VI SORTERINGSMENYN SOM LÅTER ANVÄNDAREN SORTERA PRODUKTERNA EFTER PRIS OCH NAMN.
const sortProducts = document.getElementById("sort-products");

// HÄR HÄMTAR VI ELEMENTET DÄR LADDNINGSMEDDELANDEN, FELMEDDELANDEN OCH ANNAN INFORMATION SKA VISAS SENARE
const productMessage = document.getElementById("product-message");

// HÄR HÄMTAR VI PRODUKTRUBRIKEN SOM BLA VISAR ALLA PRODUKTER, SKA SENARE KUNNA ÄNDRAS BEROENDE PÅ KATEGORI ANVÄNDAREN VALT.
const productHeading = document.getElementById("product-heading");

// HÄR HÄMTAR VI ALLA KATEGORIKNAPPAR SOM ANVÄNDS I DATAVERSIONEN.
const categoryButtons = document.querySelectorAll(".category-button");

// HÄR HÄMTAR VI KNAPPEN I NAVIGATIONSMENYN SOM ANVÄNDAREN KLICKAR PÅ FÖR ATT ÖPPNA VARUKORGEN.
const cartButton = document.getElementById("cart-button");

// HÄR HÄMTAR VI ELEMENTET SOM VISAR TOTALA ANTALET PRODUKTER I VARUKORGEN SAMT LÄGGER TILL ELLER TAR BORT AUTOMATISKT.
const cartCount = document.getElementById("cart-count");

// HÄR HÄMTAR VI HELA VARUKORGENS HTML-ELEMENT SÅ VI KAN ÖPPNA OCH STÄNGA DEN.
const cart = document.getElementById("cart");

// HÄR HÄMTAR VI KNAPPEN SOM STÄNGER VARUKORGEN.
const closeCart = document.getElementById("close-cart");

// HÄR HÄMTAR VI HTML-ELEMENTET DÄR JS SENARE SKA VISA ALLA PRODUKTERNA ANVÄNDAREN HAR LAGT I VARUKORGEN.
const cartItems = document.getElementById("cart-items");

// HÄR ÄR DET SAMMANLAGDA PRISET FÖR ALLA PRODUKTER I VARUKORGEN.
const cartTotal = document.getElementById("cart-total");

// HÄR ÄR KNAPPEN FÖR SLUTFÖR KÖPET.
const checkoutButton = document.getElementById("checkout-button");

// HÄR VISAS MEDDELANDET I VARUKORGEN EXEMPELVIS ORDERBEKRÄFTELSEN.
const cartMessage = document.getElementById("cart-message");

//-----------------------------------------------------------

// 2. VARIABLER OCH DATALAGRING

let allProducts = []; // LAGRAR MINA UTVALDA PRODUKTER.
let shoppingCart = []; // LAGRAR KUNDENS PRODUKTER I VARUKORGEN.
let selectedCategory = "alla"; // HÅLLER REDA PÅ VALD KATEGORI ANVÄNDAREN VALT.
let selectedSort = "standard"; // HÅLLER REDA PÅ VALD SORTERING ANVÄNDAREN VALT.

//-----------------------------------------------------------

// 3. API OCH PRODUKTURVAL

const productCategories = {
  frukt: [16, 31, 33, 40, 30],
  gronsaker: [21, 35, 25, 26, 37],
  mejeriprodukter: [23, 32],
  "kott-fisk": [17, 19, 24],
  skafferi: [27, 20, 38],
  koksprodukter: [48, 76]
};

const selectedProductIds = Object.values(productCategories).flat();

//-----------------------------------------------------------

// 4. RENDERING AV PRODUKTER

const renderProducts = (products) => {
  productList.innerHTML = "";

  products.forEach(product => { // GÅR IGENOM VARJE ENSKILD PRODUKT I VÅRAN ARRAY.
    const productCard = document.createElement("article"); // SKAPAR ETT NYTT HTML-ELEMENT FÖR DEN AKTUELLA PRODUKTEN.
    productCard.classList.add("product-card"); // TILLDELAR ELEMENTET CSS-KLASSEN PRODUCT-CARD SOM VI TIDIGARESKAPAT.
    productCard.innerHTML = `
    <img src="${product.thumbnail}" alt="${product.title}">
    <div class="product-info">
      <p class="product-category">${product.category}</p>
      <h3>${product.title}</h3>
      <p class="product-price">${product.price}</p>
      <button class="add-to-cart" data-id="${product.id}">
          Lägg i varukorg
      </button>
    </div>
    `;
    productList.appendChild(productCard);
  }); // AVSLUTAR VÅRAN FOREACH().
};

getAllProducts();

// CENTRALA DELEN AV AV MITT PROJEKT ALLT UPPÅT

//--------------------------------------------------------------------------

// 5. FILTRERING AV PRODUKTER

const filterProducts = () => { // SKAPAR VÅR FILTRERINGSFUNKTION.
  let filteredProducts = allProducts.slice(); // SKAPAR EN KOPIA AV PRODUKTARRAYEN FÖR ATT BEVARA ORGINALARRAYEN.

  if (selectedCategory !== "alla") { // KONTROLLERAR OM KUNDEN HAR VALT EN SPECIFIK KATEGORI.
    filteredProducts = allProducts.filter(product => // FILTRERAR PRODUKTLISTAN.
      productCategories[selectedCategory].includes(product.id) // HÄMTAR PRODUKT-ID FÖR DEN VALDA KATEGORIN.
    );  // INCLUDES(PRODUCT.ID) // KONTROLLERAR OM PRODUKTEN TILLHÖR KATEGORIN.
  }
  if (selectedSort === "lagsta-pris") { // KONTROLLERAR OM KUNDEN HAR VALT ATT SORTERA EFTER LÄGSTA PRIS.
    filteredProducts.sort((a, b) => a.price - b.price); // SORTERAR PRODUKTERNA FRÅN LÄGSTA TILL HÖGSTA PRIS.
  } else if (selectedSort === "hogsta-pris") { // KONTROLLERAR OM KUNDEN HAR VALT ATT SORTERA EFTER HÖGSTA PRIS.
    filteredProducts.sort((a, b) => b.price - a.price); // SORTERAR PRODUKTERNA FRÅN HÖGSTA TILL LÄGSTA PRIS.
  } else if (selectedSort === "namn-a-o") { // KONTROLLERAR OM KUNDEN HAR VALT ATT SORTERA PRODUKTNAMN FRÅN A TILL Ö.
    filteredProducts.sort((a, b) => a.title.localeCompare(b.title, "sv")); // JÄMFÖR PRODUKTNAMNEN OCH SORTERAR DEM I ALFABETISK ORDNING.
  } else if (selectedSort === "namn-o-a") { // KONTROLLERAR OM KUNDEN HAR VALT ATT SORTERA PRODUKTNAMN FRÅN Ö TILL A.
    filteredProducts.sort((a, b) => b.title.localeCompare(a.title, "sv")); // SORTERAR PRODUKTNAMNEN I OMVÄND ORDNING.
  }

  renderProducts(filteredProducts); // VISAR RESULTATET PÅ HEMSIDAN.
};

categoryButtons.forEach(button => { // GÅR IGENOM ALLA KATEGORI KNAPPAR I HTML.
  button.addEventListener("click", () => { // LYSSNAR EFTER ETT KLICK PÅ KNAPPEN.
    selectedCategory = button.dataset.category; // SPARAR KATEGORIN SOM KUNDEN HAR VALT.
    categoryFilter.value = selectedCategory; // UPPDATERAR MOBILMENYN MED KATEGORIN SOM KUNDEN HAR VALT PÅ DATORN

    categoryButtons.forEach(btn => { // GÅR IGENOM SAMTLIGA KATEGORIKNAPPAR.
      btn.classList.remove("active"); // TARBORT DEN GRÖNA MARKERINGEN FRÅN VARJE KNAPP.
    });

    button.classList.add("active"); // LÄGGER TILL DEN GRÖNA MARKERINGEN PÅ KNAPPEN KUNDEN KLICKADE PÅ.
    productHeading.textContent = button.textContent.trim();
    
    filterProducts(); // ANROPAR FILTRERINGSFUNKTIONEN.
  }); // AVSLUTAR HÄNDELSELYSSNAREN.
}); // AVSLUTAR FOREACH().

// FILTRERING I MOBILVERSIONEN

categoryFilter.addEventListener("change", () => { // LYSSNAR EFTER NÄR KUNDEN ÄNDRAR I KATEGORI MOBILMENYN.
  selectedCategory = categoryFilter.value; // SPARAR VÄRDET FRÅN KATEGORIN SOM KUNDEN HAR VALT.
  
  categoryButtons.forEach(button => { // GÅR IGENOM ALLA KATEGORIKNAPPAR.
    button.classList.remove("active"); // TAR BORT DEN GRÖNA MARKERINGEN FRÅN KNAPPEN.

    if (button.dataset.category === selectedCategory) { // KONTROLLERAR OM KNAPPENS KATEGORI MATCHAR KUNDENS VAL.
      button.classList.add("active"); // MARKERAR KNAPPEN SOM TILLHÖR DEN VALDA KATEGORIN.
      productHeading.textContent = button.textContent.trim(); // UPPDATERAR PRODUKTRUBRIKEN MED KATEGORINS NAMN.
    }
  });
  filterProducts(); // ANROPAR FILTRERINGSFUNKTIONEN FÖR ATT VISA PRODUKTERNA I DEN VALDA KATEGORIN.
});

//------------------------------------------------------------------------------

// 6. SORTERING AV PRODUKTER

sortProducts.addEventListener("change", () => { // LYSSNAR EFTER NÄR KUNDEN ÄNDRAR SORTERINGSALTERNATIV.
  selectedSort = sortProducts.value; // SPARAR SORTERINGALTERNATIVET SOM KUNDEN HAR VALT.
  filterProducts(); // ANROPAR FUNKTIONEN SOM FILTRERAR, SORTERAR OCH VISAR PRODUKTERNA.
});

//------------------------------------------------------------------------------

// 7. ÖPPNA VARUKOROGEN

cartButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDEN KLICKAR PÅ VARUKORGSKNAPPEN.
  cart.hidden = false; // TAR BORT VARUKORGENS DOLDA TILLSTÅND SÅ ATT DEN VISAS PÅ HEMSIDAN.
});

// STÄNG VARUKORGEN

closeCart.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDEN KLICKAR PÅ STÄNGNINGSKNAPPEN.
  cart.hidden = true; // DÖLJER VARUKORGEN FRÅN HEMSIDAN.
});

let shoppingCart = [];

// LÄGGA TILL PRODUKTER I VARUKORGEN 

const addToCart = (productId) => { // SKAPAR EN FUNKTION SOM TAR EMOT PRODUKTENS ID.
  const selectedProduct = allProducts.find(product => product.id === productId); // LETAR EFTER PRODUKTEN SOM MATCHAR DET MOTTAGNA PRODUKT.ID:T.

  if (!selectedProduct) { // KONTROLLERAR OM PRODUKTEN INTE HITTADES.
    return; // AVSLUTAR FUNKTIONEN OM PRODUKTEN INTE FINNS.
  }

  const existingProduct = shoppingCart.find(product => product.id === productId); // KONTROLLERAR OM PRODUKTEN REDAN FINNS I VARUKORGEN.

};