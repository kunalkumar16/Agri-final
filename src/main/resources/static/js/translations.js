const translations = {
    en: {
        // Buyer
        buyer_title: "🛒 Buyer Dashboard",
        search: "Search",
        qty: "Qty",
        price: "Price",
        buy: "Buy",
        quantity_placeholder: "Quantity",

        // Farmer
        farmer_title: "🌾 Farmer Dashboard",
        add_product: "Add Product",
        product_name: "Product Name",
        category: "Category",
        quantity: "Quantity",
        unit: "Unit",
        price_label: "Price",
        expiry: "Expiry Date",
        min_stock: "Min Stock Level",
        add_btn: "Add Product",
        my_products: "📦 My Products",
        no_products: "No products added yet",
        stock_in: "➕ Stock In",
        stock_out: "➖ Stock Out",
        add_qty: "Add quantity",
        remove_qty: "Remove quantity"
    },

    ta: {
        // Buyer
        buyer_title: "🛒 வாங்குபவர் டாஷ்போர்டு",
        search: "தேடு",
        qty: "அளவு",
        price: "விலை",
        buy: "வாங்கு",
        quantity_placeholder: "அளவு உள்ளிடவும்",

        // Farmer
        farmer_title: "🌾 விவசாயி டாஷ்போர்டு",
        add_product: "பொருள் சேர்க்க",
        product_name: "பொருளின் பெயர்",
        category: "வகை",
        quantity: "அளவு",
        unit: "அலகு",
        price_label: "விலை",
        expiry: "காலாவதி தேதி",
        min_stock: "குறைந்தபட்ச இருப்பு",
        add_btn: "பொருள் சேர்க்க",
        my_products: "📦 என் பொருட்கள்",
        no_products: "இன்னும் பொருட்கள் சேர்க்கப்படவில்லை",
        stock_in: "➕ இருப்பு சேர்க்க",
        stock_out: "➖ இருப்பு குறைக்க",
        add_qty: "அளவு சேர்க்க",
        remove_qty: "அளவு குறைக்க"
    }
};

function setLanguage(lang) {
    localStorage.setItem("lang", lang);
    applyTranslation();
}

function applyTranslation() {
    const lang = localStorage.getItem("lang") || "en";
    const t = translations[lang];

    // BUYER PAGE
    if (document.getElementById("buyerTitle")) {
        document.getElementById("buyerTitle").innerText = t.buyer_title;
        document.getElementById("searchBox").placeholder = t.search;
    }

    // FARMER PAGE
    if (document.getElementById("farmerTitle")) {
        document.getElementById("farmerTitle").innerText = t.farmer_title;
        document.getElementById("addProductTitle").innerText = t.add_product;
        document.getElementById("myProductsTitle").innerText = t.my_products;

        document.getElementById("name").placeholder = t.product_name;
        document.getElementById("quantity").placeholder = t.quantity;
        document.getElementById("unit").placeholder = t.unit;
        document.getElementById("price").placeholder = t.price_label;
        document.getElementById("minStock").placeholder = t.min_stock;

        document.getElementById("addBtn").innerText = t.add_btn;
    }
}