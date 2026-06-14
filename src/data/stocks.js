export const stocks = [
  { id: 'aapl', name: 'Apple', ticker: 'AAPL', emoji: '🍎', color: '#f0f4ff', sector: 'Technology', price: 213.49, change: 1.24, reason: 'iPhone 17 launch drove buying today' },
  { id: 'tsla', name: 'Tesla', ticker: 'TSLA', emoji: '⚡', color: '#fff8f0', sector: 'Electric Vehicles', price: 248.12, change: -2.31, reason: 'EV competition from China pressuring prices' },
  { id: 'nke', name: 'Nike', ticker: 'NKE', emoji: '👟', color: '#f0fff8', sector: 'Consumer Goods', price: 89.33, change: 0.87, reason: 'New collab announcement boosted hype' },
  { id: 'msft', name: 'Microsoft', ticker: 'MSFT', emoji: '💻', color: '#f0f8ff', sector: 'Technology', price: 415.20, change: 0.54, reason: 'Azure cloud growth beat expectations' },
  { id: 'meta', name: 'Meta', ticker: 'META', emoji: '👓', color: '#f5f0ff', sector: 'Social Media', price: 524.67, change: 1.87, reason: 'Ray-Ban smart glasses sales surging' },
  { id: 'nflx', name: 'Netflix', ticker: 'NFLX', emoji: '🎬', color: '#fff0f0', sector: 'Entertainment', price: 631.78, change: 3.12, reason: 'Subscriber numbers beat expectations' },
  { id: 'mcd', name: "McDonald's", ticker: 'MCD', emoji: '🍔', color: '#fffbf0', sector: 'Food & Beverage', price: 287.45, change: 0.32, reason: 'Steady earnings from global locations' },
  { id: 'amzn', name: 'Amazon', ticker: 'AMZN', emoji: '📦', color: '#fff8f0', sector: 'E-Commerce', price: 189.32, change: -0.45, reason: 'AWS growth slightly missed estimates' },
]

export const etfs = [
  { id: 'voo', name: 'S&P 500 ETF', ticker: 'VOO', emoji: '🇺🇸', color: '#f0f4ff', sector: '500 biggest US companies', price: 512.34, change: 0.81, reason: 'Broad market rally today' },
  { id: 'qqq', name: 'Nasdaq 100', ticker: 'QQQ', emoji: '💡', color: '#f5f0ff', sector: 'Top 100 tech companies', price: 478.90, change: 1.12, reason: 'Tech stocks leading the market' },
  { id: 'vt', name: 'Total World ETF', ticker: 'VT', emoji: '🌍', color: '#f0fff8', sector: 'Entire world stocks', price: 112.45, change: 0.43, reason: 'Global markets broadly positive' },
  { id: 'gld', name: 'Gold ETF', ticker: 'GLD', emoji: '🥇', color: '#fffbf0', sector: 'Commodity — Gold', price: 223.67, change: 0.28, reason: 'Investors buying safety assets' },
]

export const commodities = [
  { id: 'gold', name: 'Gold', ticker: 'XAU', emoji: '🥇', color: '#fffbf0', sector: 'Precious Metal', price: 3325.40, change: 0.28, reason: 'Safe haven demand rising' },
  { id: 'silver', name: 'Silver', ticker: 'XAG', emoji: '🥈', color: '#f5f5f5', sector: 'Precious Metal', price: 33.21, change: -0.54, reason: 'Industrial demand softening' },
  { id: 'oil', name: 'Crude Oil', ticker: 'WTI', emoji: '🛢️', color: '#fff8f0', sector: 'Energy', price: 78.45, change: -1.23, reason: 'OPEC output increase announced' },
  { id: 'btc', name: 'Bitcoin', ticker: 'BTC', emoji: '₿', color: '#fffbf0', sector: 'Crypto', price: 103420, change: 2.34, reason: 'Institutional buying pushing prices up' },
  { id: 'wheat', name: 'Wheat', ticker: 'WEAT', emoji: '🌾', color: '#fffdf0', sector: 'Agriculture', price: 5.43, change: -0.87, reason: 'Good harvest forecasts in Europe' },
]

export const learnTopics = {
  stocks: [
    { id: 's1', emoji: '📈', title: 'What is a stock?', body: 'When a company wants to grow, it sells small pieces of itself to the public. Each piece is called a stock or share. If the company does well, your piece becomes worth more.', analogy: 'Like owning a slice of pizza. If the pizza gets bigger, your slice is worth more too.', quiz: { q: 'What happens to your stock if the company does well?', options: ['It goes down', 'It goes up', 'Nothing changes'], answer: 1 } },
    { id: 's2', emoji: '💸', title: 'What is a dividend?', body: 'Some companies share their profits with shareholders every few months. This payment is called a dividend. You get paid just for holding the stock — even if you do nothing.', analogy: 'Like getting rent money every month just for owning a building.', quiz: { q: 'What is a dividend?', options: ['A type of stock', 'A profit payment to shareholders', 'A stock price drop'], answer: 1 } },
    { id: 's3', emoji: '🎢', title: 'Why do prices move?', body: 'Stock prices change based on how many people want to buy vs sell. Good news = more buyers = price goes up. Bad news = more sellers = price drops.', analogy: 'Like sneaker prices. Rare collab drops = everyone wants it = resale price goes crazy.', quiz: { q: 'What makes a stock price go up?', options: ['More sellers than buyers', 'More buyers than sellers', 'The weather'], answer: 1 } },
    { id: 's4', emoji: '📊', title: 'What is market cap?', body: 'Market cap is the total value of a company. You calculate it by multiplying the stock price by the number of shares. Apple has one of the biggest market caps in the world.', analogy: 'Like the total value of all the pizza slices combined.', quiz: { q: 'How do you calculate market cap?', options: ['Price + shares', 'Price × shares', 'Price ÷ shares'], answer: 1 } },
  ],
  etfs: [
    { id: 'e1', emoji: '🧺', title: 'What is an ETF?', body: 'An ETF is a basket of many stocks bundled into one. Instead of picking one company, you own a tiny piece of hundreds at once. Much less risky than single stocks.', analogy: 'Like buying a meal deal instead of just one item. You get everything in one go.', quiz: { q: 'Why are ETFs less risky than single stocks?', options: ['They cost more', 'They spread risk across many companies', 'They never drop in value'], answer: 1 } },
    { id: 'e2', emoji: '🇺🇸', title: 'What is the S&P 500?', body: 'The S&P 500 is an index of the 500 biggest companies in the US. When people say "the market went up today" they usually mean the S&P 500 went up.', analogy: 'Like the top 500 songs chart, but for companies. If the chart goes up, most big companies are doing well.', quiz: { q: 'How many companies are in the S&P 500?', options: ['100', '500', '1000'], answer: 1 } },
  ],
  commodities: [
    { id: 'c1', emoji: '🥇', title: 'What is a commodity?', body: 'Commodities are raw materials like gold, oil, wheat, and copper. People trade them just like stocks. When there is less of something, the price goes up.', analogy: 'Like limited edition sneakers. Less supply = higher price.', quiz: { q: 'What happens to a commodity price when supply drops?', options: ['It goes down', 'It goes up', 'It stays the same'], answer: 1 } },
    { id: 'c2', emoji: '₿', title: 'What is Bitcoin?', body: 'Bitcoin is a digital currency not controlled by any government or bank. Only 21 million Bitcoin will ever exist, which is why many people see it as digital gold.', analogy: 'Like a rare trading card. The rarer it is, the more people want it.', quiz: { q: 'Why do people compare Bitcoin to gold?', options: ['Both are yellow', 'Both have limited supply', 'Both are heavy'], answer: 1 } },
  ],
  bonds: [
    { id: 'b1', emoji: '📄', title: 'What is a bond?', body: 'A bond is like lending money to a company or government. They promise to pay you back with interest after a set period. Much safer than stocks but lower returns.', analogy: 'Like lending your friend $100 and they give you back $105 next year.', quiz: { q: 'What is a bond?', options: ['A type of stock', 'A loan you give to a company or government', 'A commodity'], answer: 1 } },
    { id: 'b2', emoji: '🏦', title: 'Stocks vs Bonds', body: 'Stocks are higher risk, higher reward. Bonds are lower risk, lower reward. Most smart investors hold both — stocks for growth, bonds for safety.', analogy: 'Like a diet. You need both protein (stocks) and vegetables (bonds) for balance.', quiz: { q: 'Which is generally safer?', options: ['Stocks', 'Bonds', 'Both are the same'], answer: 1 } },
  ]
}