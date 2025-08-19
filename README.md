# CalCryptor 🧮₿

> **The revolutionary crypto calculator** - Integrate real-time prices directly into your calculations

[![Live Demo](https://img.shields.io/badge/🚀_Live-Demo-ff6b35?style=for-the-badge)](https://your-demo-link.com)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://javascript.info/)
[![MIT License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

![CalCryptor Demo](https://i.supaimg.com/d0b4079b-e10b-4cce-8da2-54d4e0d7753d.png)

## ✨ What is CalCryptor?

**One simple click on Bitcoin** → Current price appears  
**Add your operations** → `45,000.50 + 2,500.75`  
**Press =** → Instant result!  

No more back-and-forth between calculator and crypto sites. CalCryptor combines both in one elegant interface.

## 🚀 Features

### 💎 **9 Real-time Cryptocurrencies**
| Crypto | Symbol | Update Rate |
|--------|--------|-------------|
| Bitcoin | ₿ | Every 10s |
| Ethereum | ◊ | Every 10s |
| Ripple | ✕ | Every 10s |
| Tether | ₮ | Every 10s |
| BNB | ◈ | Every 10s |
| Solana | ◎ | Every 10s |
| Dogecoin | Ð | Every 10s |
| Bittensor | τ | Every 10s |
| Toncoin | ◆ | Every 10s |

### ⚡ **Advanced Features**
- 🔄 **Real-time** - Prices via CoinGecko API
- 🧮 **Complete expressions** - Keep your calculation visible until result
- 📱 **Responsive** - Mobile, tablet, desktop

## 🎮 Try it now

**👉 [Live Demo](https://FuegoDev369.github.io/calcryptor)**

### Quick usage example
```
1️⃣ Click Bitcoin → 45,000.50
2️⃣ Click + → 45,000.50+
3️⃣ Click Ethereum → 45,000.50+2,500.75
4️⃣ Click = → 47,501.25 ✨
```

## 🛠️ Installation

### Option 1: Direct usage
```bash
git clone https://github.com/FuegoDev369/calcryptor.git
cd calcryptor
# Open index.html in your browser
```

### Option 2: Local server
```bash
git clone https://github.com/your-username/calcryptor.git
cd calcryptor
python -m http.server 8000
# → http://localhost:8000
```

## 📁 Structure
```
calcryptor/
├── index.html              # Main interface  
├── style.css               # Styles and themes
├── script.js               # Logic + API
├── README.md
└── LICENSE
```

## 🔧 Customization

### Add a cryptocurrency
```javascript
// In crypto-script.js
cryptoConfig: {
    'your-crypto': { symbol: 'YOUR', name: 'Your Crypto' }
}
```

### Change update interval
```javascript
// Modify this line (default: 10 seconds)
setInterval(() => this.fetchCryptoPrices(), 10000);
```

## 🤝 Contributing

PRs are welcome! For major changes:

1. Fork the project
2. Create your branch (`git checkout -b feature/super-feature`)
3. Commit (`git commit -m 'Add super feature'`)
4. Push (`git push origin feature/super-feature`)
5. Open a Pull Request

## 🐛 Issues & Support

**Bug?** → [Create an issue](https://github.com/FuegoDev369/calcryptor/issues)  
**Question?** → [Discussions](https://github.com/FuegoDev369/calcryptor/discussions)

## 📈 Roadmap

- [ ] 📊 Integrated price charts
- [ ] 💾 Calculation history
- [ ] 🌍 More currencies (EUR, JPY...)
- [ ] 📱 Native mobile app
- [ ] 🔔 Custom price alerts

## ⚠️ Disclaimer

CalCryptor displays real-time prices **for informational purposes only**. Does not constitute financial advice. DYOR (Do Your Own Research)!

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- 🦎 [CoinGecko API](https://coingecko.com) - Free price data
- 🎨 Design inspired by the best mobile calculators
- 🚀 Crypto community for feedback

---

<div align="center">

**Created with 💎 by [FuegoDev](https://github.com/FuegoDev369)**

[![⭐ Star](https://img.shields.io/badge/⭐-Star_this_repo-yellow?style=for-the-badge)](https://github.com/your-username/calcryptor)
[![🐦 Follow](https://img.shields.io/badge/🐦-Follow-1DA1F2?style=for-the-badge)](https://twitter.com/your-handle)

</div>
