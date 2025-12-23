# Teleprompter

A modern, feature-rich web-based teleprompter application designed for professional video production. Built with vanilla JavaScript, Three.js, and CSS, featuring smooth animations, theme support, and customizable text settings.

![Teleprompter](https://img.shields.io/badge/Teleprompter-Professional-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### Core Functionality
- **Play/Pause Control** - Smooth scrolling teleprompter with play/pause functionality
- **Adjustable Speed** - Control scroll speed from 10-240 px/s via slider or keyboard
- **Full-Screen Mode** - Automatically hides navbar when playing for distraction-free reading
- **Restart** - Quickly reset to the beginning of the text

### Customization
- **Text Settings Panel** - Edit text, color, and font size in real-time
- **Theme Support** - Light and dark mode with automatic logo switching
- **Default Settings** - Save your preferred settings as defaults for each theme
- **Smart Contrast** - Automatically creates contrasting defaults for opposite themes

### User Experience
- **Smooth Animations** - Fluid transitions and pop-in animations throughout
- **Loading Screen** - Dynamic Three.js fluid animation with rotating circle
- **Keyboard Shortcuts** - Full keyboard control for efficient operation
- **Responsive Design** - Works seamlessly on different screen sizes

## 🚀 Quick Start

### Option 1: Direct Open
Simply open `index.html` in your browser (double-click the file).

### Option 2: Local Server (Recommended)
```bash
# Using Python
python3 -m http.server 8000 --bind 127.0.0.1

# Or using Node.js
npx http-server -p 8000
```

Then navigate to `http://127.0.0.1:8000/` in your browser.

## ⌨️ Keyboard Controls

| Key | Action |
|-----|--------|
| `Space` | Play/Pause |
| `↑` / `↓` | Increase/Decrease speed |
| `R` | Restart to beginning |
| `Escape` | Close settings panel |

## 🎨 Customization Guide

### Text Settings
1. Click **"Text settings"** button in the navbar
2. Edit your text in the textarea
3. Adjust text color using the color picker
4. Change font size with the slider
5. Click **"Set as Default"** to save settings for the current theme

### Setting Defaults
- When you set defaults in **light mode**, contrasting defaults are automatically created for **dark mode** (and vice versa)
- This ensures optimal readability in both themes
- Defaults are theme-specific and load automatically when switching themes

### Resetting
- Click **"Reset text"** to restore your saved defaults
- If no defaults are set, it uses the original default values

## 🎭 Themes

The application supports two themes:

- **Light Mode** (Default) - Clean, bright interface perfect for well-lit environments
- **Dark Mode** - Reduced eye strain for low-light conditions

Toggle between themes using the **Theme** button in the top-right corner. The logo automatically switches to match the current theme.

## 📁 Project Structure

```
teleprompter-website/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Application logic and Three.js loader
├── assets/             # SVG assets (legacy)
├── logos/              # Theme-specific logo images
│   ├── lightMode.png   # Logo for light theme
│   └── darkMode.png    # Logo for dark theme
└── README.md           # This file
```

## 🛠️ Technical Details

### Technologies Used
- **Vanilla JavaScript** - No frameworks, pure JS for performance
- **Three.js** - 3D fluid animation for loading screen
- **CSS3** - Modern CSS with custom properties, animations, and glassmorphism
- **HTML5** - Semantic markup with accessibility features

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

### Performance
- Optimized animations using `requestAnimationFrame`
- Efficient particle system for loading animation
- Smooth 60fps scrolling performance

## 🎬 Use Cases

Perfect for:
- **Video Production** - Professional teleprompter for video shoots
- **Presentations** - Practice and deliver presentations smoothly
- **Content Creation** - Record videos with script assistance
- **Live Streaming** - Read scripts while maintaining eye contact

## 📝 License

This project is open source and available for use in professional video production workflows.

## 🤝 Contributing

This is a project for EXQ Digital / ILUM video production. For suggestions or improvements, please contact the development team.

---

**Built with ❤️ for professional video production**
