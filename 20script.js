const stocks = [
    { symbol: "AAPL", name: "Apple Inc.", price: 178.45, change: 0 },
    { symbol: "GOOGL", name: "Alphabet Inc.", price: 132.30, change: 0 },
    { symbol: "AMZN", name: "Amazon.com Inc.", price: 124.90, change: 0 },
    { symbol: "MSFT", name: "Microsoft Corp.", price: 310.50, change: 0 },
    { symbol: "TSLA", name: "Tesla Inc.", price: 220.15, change: 0 }
];

const stockContainer = document.getElementById("stockContainer");
const searchInput = document.getElementById("searchInput");

// Render stock cards
function renderStocks(stockList) {
    stockContainer.innerHTML = "";
    stockList.forEach(stock => {
        const card = document.createElement("div");
        card.classList.add("stock-card");
        card.innerHTML = `
            <h3>${stock.name}</h3>
            <p class="symbol">${stock.symbol}</p>
            <p class="price">$${stock.price.toFixed(2)}</p>
            <p class="change ${stock.change >=0 ? "up" : "down"}">${stock.change >=0 ? "+" : ""}${stock.change.toFixed(2)}%</p>
        `;
        stockContainer.appendChild(card);
    });
}

// Simulate price updates
function updatePrices() {
    stocks.forEach(stock => {
        const change = (Math.random() - 0.5) * 2; // random change between -1% and +1%
        stock.change = change;
        stock.price = stock.price * (1 + change/100);
    });
    renderStocks(stocks);
}

// Search functionality
searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();
    const filtered = stocks.filter(stock =>
        stock.symbol.toLowerCase().includes(keyword) ||
        stock.name.toLowerCase().includes(keyword)
    );
    renderStocks(filtered);
});

// Initial render
renderStocks(stocks);

// Update prices every 5 seconds
setInterval(updatePrices, 5000);
