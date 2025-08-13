# Bromism Coin - Professional Single Page Website

A clean, professional single-page website for Bromism Coin featuring live token statistics with a modern glassmorphism design.

## 🚀 Features

- **Live Token Statistics**: Real-time data fetched from the AssetDash API
- **Professional Design**: Clean white background with glassmorphism cards
- **Mobile-First**: Responsive layout that works perfectly on all devices
- **Interactive Elements**: Copy contract address functionality
- **Modern UI**: Minimal, professional design with black text on white background

## 🎨 Design

### Color Scheme
- **White Background**: `#F5F7FA` - Clean, professional base
- **Purple**: `#6B4AA1` - Primary brand color
- **Neon Green**: `#39FF88` - Accent and success states
- **Amber**: `#F0A500` - Warning and secondary elements
- **Black Text**: `#0B0F14` - High contrast, readable text

### Typography
- **Font**: Inter (Google Fonts)
- **Style**: Clean, professional, minimal clutter

## 📱 Responsive Design

- **Mobile**: 2×2 grid for stats, stacked elements
- **Desktop**: Single row stats layout, enhanced spacing

## 🔧 Technical Details

### API Integration
- **Endpoint**: `https://screener-api.assetdash.com/moby_screener/tokens/details_v2/solana/Gs2iFzwNsmHvQUpBqDsNzsvk6ghxbf9dyd3AXpdDRVtL`
- **Data**: Market Cap, Liquidity, Volume, Holders
- **Error Handling**: Graceful fallback for API failures

### Browser Support
- Modern browsers with ES6+ support
- Fallback clipboard functionality for older browsers

## 📁 File Structure

```
bromism/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles with glassmorphism design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in a web browser
3. **View** the live website with real-time token statistics

### Local Development

For local development, you can use any static file server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🎯 Key Components

### Hero Section
- **Title**: "Bromism" with clean typography
- **Tagline**: "Let's tokenize bromism and build a community of AI-induced bros."
- **Glassmorphism Cards**: Modern, translucent design elements

### Contract Address
- **Address**: `Gs2iFzwNsmHvQUpBqDsNzsvk6ghxbf9dyd3AXpdDRVtL`
- **Copy Button**: One-click copy to clipboard with visual feedback

### Live Statistics
- **Market Cap**: Real-time market capitalization
- **Liquidity**: Current liquidity pool value
- **Volume**: 24-hour trading volume
- **Holders**: Number of token holders

### Call-to-Action
- **Join Community Button**: Links to Telegram community

## 🔧 Customization

### Colors
Modify the CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #6B4AA1;
    --secondary-color: #39FF88;
    --accent-color: #F0A500;
    --background-color: #F5F7FA;
    --text-color: #0B0F14;
}
```

### API Endpoint
Update the API URL in `script.js`:

```javascript
const response = await fetch('your-new-api-endpoint');
```

### Contract Address
Change the contract address in `index.html`:

```html
<span id="contract-address">Your-Contract-Address</span>
```

## ♿ Accessibility Features

- **ARIA Labels**: All interactive elements have proper labels
- **Keyboard Navigation**: Full keyboard support for all functions
- **Screen Reader Support**: Semantic HTML structure
- **High Contrast**: Black text on white background for readability

## 📊 Performance

- **Lightweight**: Minimal dependencies, fast loading
- **Optimized**: Clean CSS and JavaScript
- **Efficient**: Simple, focused functionality

## 🔒 Security

- **CORS Handling**: Proper error handling for API requests
- **XSS Prevention**: Safe DOM manipulation
- **Secure Links**: External links open in new tabs with proper attributes

## 📈 Future Enhancements

Potential improvements for future versions:

- **Price Charts**: Interactive price history charts
- **Social Links**: Integration with social media platforms
- **News Feed**: Latest updates and announcements
- **Wallet Integration**: Direct wallet connection for trading

## 🤝 Contributing

This is a single-page website project. For modifications:

1. Fork the repository
2. Make your changes
3. Test across different devices and browsers
4. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For questions or support regarding the Bromism Coin website, please refer to the project documentation or contact the development team.

---

**Built with ❤️ for the Bromism community**
