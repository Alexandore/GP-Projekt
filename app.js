// API-ADRESSEM SOM ANVÄNDS FÖR ATT HÄMTA PRODUKTERNA.
const API_URL = 'https://dummyjson.com/products';

const getAllProducts = async () => {
  productMessage.textContent = "Laddar produkter..."; // VISAR LADDNINGSMEDDELANDET.
  productMessage.classList.remove("error"); // TAR BORT TIDIGARE FELMARKERING.
  productMessage.classList.add("loading"); // TILLDELAR CSS-KLASSEN LOADING.

  try { // FÖRSÖKER HÄMTA PRODUKTERNA FRÅN API.
    const res = await fetch(API_URL + "?limit=0"); // HÄMTAR PRODUKTERNA FRÅN API.

    if (!res.ok) { // KONTROLLERAR OM HTTP-SVARET INTE ÄR FRAMGÅNGSRIKT.
      throw new Error("kunde inte hämtar produkter"); // KASTAR ETT FEL SOM FÅNGAS AV CATCH.
    }

    const products = await res.json(); // OMVANDLAR JSON-SVARET TILL JAVASCRIPT-DATA.

    allProducts = products.products.filter(product => // FILTRERAR PRODUKTERNA FRÅN API.
      selectedProductIds.includes(product.id) // KONTROLLERAR OM PRODUKTENS ID FINNS I VÅRT URVAL.
    );

    filterProducts(); // ANROPAR FUNKTIONEN SOM FILTRERAR, SORTERAR OCH VISAR PRODUKTERNA EFTER API-HÄMTNINGEN.

    productMessage.textContent = ""; // RENSAR LADDNINGSMEDDELANDET.
    productMessage.classList.remove("loading"); // TAR BORT CSS-KLASSEN LOADING.

  } catch (error) { // FÅNGAR UPP FEL SOM UPPSTÅR INUTI TRY.
    console.error(error); // VISAR DET TEKNISKA FELET I KONSOLEN.
    productMessage.classList.remove("loading"); // AVSLUTAR LADDNINGSTILLSTÅNDET.
    productMessage.classList.add("error"); // TILLDELAR CSS-KLASSEN ERROR.
    productMessage.textContent = "Kunde inte ladda produkter. Försök igen."; // VISAR FELMEDDELANDET.

    const retryButton = document.createElement("button"); // SKAPAR EN NY HTML-KNAPP.
    retryButton.textContent = "Försök igen"; // TILLDELAR KNAPPEN EN TEXT.
    productMessage.appendChild(retryButton); // LÄGGER TILL KNAPPEN I FELMEDDELANDET.
    
    retryButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDEN KLICKAR PÅ KNAPPEN.
      getAllProducts(); // ANROPAR FUNKTIONEN SOM HÄMTAR PRODUKTERNA PÅ NYTT.
    });
  }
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

// PRODUKT-ID:N ÄR HÅRDKODADE FÖR ATT ANPASSA SORTIMENTET  TILL JORDNÄRAS KONCEPT.
// EGNA KATEGORIER SKAPAS EFTERSOM API:T SAKNAR DEN ÖNSKADE KATEGORIINDELNINGEN.
// PRODUKTNAMN, BILDER OCH PRISER HÄMTAR DYNAMISKT FRÅN API:T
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

    const addButton = productCard.querySelector(".add-to-cart"); // HÄMTAR KNAPPEN FRÅN DET AKTUELLA PRODUKTKORTET.
    addButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDE KLICKAR PÅ KNAPPEN.
      addToCart(product.id); // ANROPAR VARUKORGSFUNKTIONEN OCH SKCIKAR MED PRODUKTENS ID.
    });

  }); // AVSLUTAR VÅRAN FOREACH().
};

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

// LÄGGA TILL PRODUKTER I VARUKORGEN 

const addToCart = (productId) => { // SKAPAR EN FUNKTION SOM TAR EMOT PRODUKTENS ID.
  const selectedProduct = allProducts.find(product => product.id === productId); // LETAR EFTER PRODUKTEN SOM MATCHAR DET MOTTAGNA PRODUKT.ID:T.

  if (!selectedProduct) { // KONTROLLERAR OM PRODUKTEN INTE HITTADES.
    return; // AVSLUTAR FUNKTIONEN OM PRODUKTEN INTE FINNS.
  }

  const existingProduct = shoppingCart.find(product => product.id === productId); // KONTROLLERAR OM PRODUKTEN REDAN FINNS I VARUKORGEN.

  if (existingProduct) { // KONTROLLERAR OM PRODUKTEN REDAN FINNS I VARUKORGEN.
    existingProduct.quantity += 1; // ÖKAR ANTALET AV DEN BEFINTLIGA PRODUKTEN MED 1.
  } else { // KÖRS OM PRODUKTEN INTE REDAN FINNS I VARUKORGEN.
    shoppingCart.push ({ // LÄGGER TILL ETT NYTT PRODUKTOBJEKT I VARUKORGEN.
      id: selectedProduct.id, // HÄMTAR PRODUKTENS ID.
      title: selectedProduct.title, // HÄMTAR PRODUKTENS NAMN.
      price: selectedProduct.price, // HÄMTAR PRODUKTENS PRIS.
      thumbnail: selectedProduct.thumbnail, // HÄMTAR PRODUKTENS BILD.
      quantity: 1 // ANGER ATT KUNDEN LÄGGER TILL ETT ECEMPLAR AV PRODUKTEN.
    }) // AVSLUTAR OBJEKTET OCH PUSH-METODEN.
  }
cartMessage.textContent = ""; // RENSAR TIDIGARE ORDERBEKRÄFTELSE NÄR KUNDEN LÄGGER TILL EN PRODUKT.
renderCart(); // UPPDATERAR VARUKORGENS VISUELLA INNEHÅLL EFTER ATT EN PRODUKT LAGTS TILL.
};

//-----------------------------------------------------------------------------------

// RENDERING AV PRODUKTERNA I VARUKORGEN.

const renderCart = () => { // SKAPAR FUNKTIONEN SOM VIAR VARUKORGENS INNEHÅLL.
  cartItems.innerHTML = ""; // RENSAR VARUKORGENS TIDIGARE HTML-INNEHÅLL.

  if (shoppingCart.length === 0) { // KONTROLLERAR OM VARUKORGEN ÄR TOM.
    cartItems.innerHTML = '<p class="empty-cart">Din varukorg är tom.</p>'; // VISAR ETT MEDDELANDE NÄR VARUKORGEN ÄR TOM.
  }


  shoppingCart.forEach(product => { // GÅR IGENOM VARJE PRODUKTOBJEKT I VARUKORGEN.
    const cartItem = document.createElement("article"); // SKAPAR ETT HTML-ELEMENT FÖR PRODUKTEN.
    cartItem.classList.add("cart-item"); // TILLDELAR ELEMENTET CSS-KLASSEN CART-ITEM.

    cartItem.innerHTML = `
      <h3>${product.title}</h3>
      <p>Pris: ${product.price}</p>
      <div class="cart-controls">
        <button type="button" class="decrease-quantity">-</button>
        <span>${product.quantity}</span>
        <button type="button" class="increase-quantity">+</button>
        <button type="button" class="remove-item">Ta bort</button>
      </div>
    `; // SKAPAR PRODUKTENS HTML-INNEHÅLL I VARUKORGEN.

    cartItems.appendChild(cartItem); // LÄGGER TILL PRODUKTENS HTML-ELEMENT I VARUKORGEN.

    const increaseButton = cartItem.querySelector(".increase-quantity"); // HÄMTAR PLUSKNAPPEN FÖR DEN AKTUELLA PRODUKTEN.
    increaseButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDEN KLICKAR PÅ PLUSKNAPPEN.
      addToCart(product.id); // ANROPAR BEFINTLIG FUNKTION FÖR ATT ÖKA PRODUKTENS ANTAL.
    });

    const decreaseButton = cartItem.querySelector(".decrease-quantity"); // HÄMTAR MINUSKNAPPEN FÖR DEN AKTUELLA PRODUKTEN.
    decreaseButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDEN KLICKAR PÅ MINUKNAPPEN.
      if (product.quantity > 1) { // KONTROLLERAR ATT PRODUKTENS ANTAL ÄR STÖRRE ÄN 1.
        product.quantity -= 1; // MINSKAR PRODUKTENS ANTAL MED 1.
        renderCart(); // UPPDATERAR VARUKORGENS VISUELLA INNEHÅLL.
      }
    });

    const removeButton = cartItem.querySelector(".remove-item"); // HÄMTAR KNAPPEN SOM TAR BORT PRODUKTEN.
    removeButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUNDEN KLICKAR PÅ TA BORT.
      shoppingCart = shoppingCart.filter(item => item.id !== product.id); // BEHÅLLER ALLA PRODUKTER UTOM DEN KUNDEN VILL TA BORT.
      renderCart(); // UPPDATERAR VARUKORGENS VISUELLA INNEHÅLL.
    });
  }); // AVSLUTAR FOREACH-METODEN
  // BERÄKNING AV VARUKORGENS TOTALPRIS.
  let totalPrice = 0; // SKAPAR EN VARIABEL MED STARTVÄRDET 0.
  let totalQuantity = 0; // SKAPAR EN VARIABEL SOM LAGRAR DET TOTALA ANTALET PRODUKTER I VARUKORGEN.
  for (const product of shoppingCart) { // GÅR IGENOM ALLA PRODUKTER I VARUKORGEN.
    totalPrice += product.price * product.quantity; // MULTIPLICERAR STYCKPRISET MED ANTALET OCH ADDERAR RESULTATET TILL TOTALPRISET.
    totalQuantity += product.quantity; // ADDERAR PRODUKTENS ANTAL TILL VARUKORGENS TOTALA ANTAL.
  }
  cartTotal.textContent = totalPrice.toFixed(2); // VISAR TOTALPRISET MED TVÅ DECIMALER I HTML.
  cartCount.textContent = totalQuantity; // UPPDATERAR ANTALET PRODUKTER I NAVIGATIONSMENYN.
  checkoutButton.disabled = shoppingCart.length === 0; // INAKTIVERAR KÖPKNAPPEN OM VARUKORGEN ÄR TOM.
} // AVSLUTAR RENDERINGSFUNKTIONEN.

// 8. SLUTFÖR KÖP OCH ORDERBEKRÄFTELSE

checkoutButton.addEventListener("click", () => { // LYSSNAR EFTER NÄR KUDEN KLICKAR PÅ SLUTFÖR KÖP.
  if (shoppingCart.length > 0) { // KONTROLLERAR ATT VARUKORGEN INNEHÅLLER PRODUKTER.
    shoppingCart = []; // TÖMMER VARUKORGEN GENOM ATT TILLDELA EN TOM ARRAY.
    renderCart(); // UPPDATERAR VARUKORGEN EFTER ATT KÖPET HAR SLUTFÖRTS.
    cartMessage.textContent = "Tack för ditt köp! Din beställning är mottagen."; // VISAR ORDERBEKRÄFTELSE.
    cartMessage.classList.add("success");  // TILLDELAR MEDDELANDET DEN GRÖNA CSS-KLASSEN.
  }
});

//------------------------------------------------------------------

// 9. START AV APPLIKATIONEN

renderCart(); // INITIALISERAR VARUKORGEN NÄR HEMSIDAN STARTAR.
getAllProducts(); // STARTAR HÄMTNINGEN AV PRODUKTER FRÅN API:T.