# Bold & Creative Developer Portfolio

A bold, creative, and interactive personal portfolio website for software developers and automation engineers. This portfolio is designed to feel like a digital playground — blending tech innovation with creativity, featuring a dark mode with vibrant accent gradients, interactive elements, and a unique layout.

## Features

- **Bold Typography & Modern Design**: Dark mode with vibrant accent gradients (purple, teal, neon highlights)
- **Interactive Elements**: Micro-animations, hover effects, 3D transformations, and smooth transitions
- **Creative Layout**: Asymmetric sections with a modern "tech conference" vibe
- **Theme Toggle**: Switch between dark and light modes
- **Dynamic Content**: Animated typing effect in the hero section
- **Interactive Timeline**: Visual journey showing career progression
- **3D Project Cards**: Flip effect revealing detailed project information
- **Skills Visualization**: Radar chart displaying technical proficiency
- **Philosophy Section**: Showcasing personal principles about automation & problem-solving
- **Enhanced Contact Section**: Playful design with animated form validation
- **Responsive Design**: Optimized for all device sizes
- **Performance Optimized**: Fast loading and smooth animations

## Sections

1. **Hero Section**: Large animated headline with unique tagline, avatar with orbiting tech icons, and dynamic typed text
2. **Journey Section**: Interactive timeline showing career progression with dates, roles, and tech stacks
3. **Projects Section**: Creative layout with hover effects, 3D flip cards, and detailed project information
4. **Skills Section**: Animated skills showcase with radar chart visualization and categorized skill tags
5. **Philosophy Section**: Personal quote and core principles about automation and problem-solving
6. **Client Feedback**: Enhanced testimonials with quote styling and navigation controls
7. **Connect Section**: Playful contact form with animations, social links, and detailed contact information

## How to Customize

### Basic Information

Edit the `index.html` file to replace placeholder text with your information:

- Update your name, title, and animated tagline in the Hero section
- Customize the typed.js strings for the dynamic text animation
- Modify the Journey timeline with your own career progression
- Replace project details, images, and technologies in the project cards
- Update skill tags and their levels for the radar chart visualization
- Add your own philosophy and principles about automation/development
- Replace testimonial content with your client feedback
- Update contact information, avatar, and social links

### JavaScript

The `js/main.js` file contains enhanced scripts for:

- Theme toggle between light and dark modes with localStorage persistence
- Dynamic text typing animation using Typed.js
- Orbit animation for tech icons in the hero section
- Interactive timeline with hover effects
- Project filtering and 3D flip card animations
- Skills radar chart visualization using Chart.js
- Enhanced form validation with animations
- Testimonial slider with auto-advance and navigation controls
- Scroll indicator and active section highlighting
- Glitch hover effects and parallax scrolling

You can modify these functions or add your own JavaScript as needed.

### Images

Replace the placeholder images in the `assets/images/` directory with your own:

- `avatar.jpg` - Your profile photo for the hero section and contact card
- `project-1.jpg`, `project-2.jpg`, etc. - Project screenshots for the 3D flip cards
- `testimonial-1.jpg`, `testimonial-2.jpg`, etc. - Testimonial author photos with gradient borders
- `tech-icons/` - SVG icons for the orbiting tech stack visualization
- `bg-pattern.svg` - Background pattern for hero and contact sections

### Colors

To change the color scheme, edit the CSS variables in the `:root` section of `css/styles.css`:

```css
:root {
    /* Color Variables - Bold Creative Theme */
    --bg-primary: #0a0a0a;
    --bg-secondary: #151515;
    --bg-card: #1a1a1a;
    --text-primary: #f5f5f5;
    --text-secondary: #b3b3b3;
    --accent-purple: #9d4edd;
    --accent-teal: #06d6a0;
    --accent-neon: #f72585;
    --accent-gradient: linear-gradient(135deg, var(--accent-purple), var(--accent-teal));
    --glitch-color-1: #f72585;
    --glitch-color-2: #4361ee;
    /* ... */
}
```

## Viewing the Website

You can view the website by opening the `index.html` file in any web browser. For the best experience, use a modern browser like Chrome, Firefox, Edge, or Safari.

For local development with live reloading, you can use tools like:

- [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension for VS Code
- Python's built-in HTTP server: `python -m http.server`
- Node.js [http-server](https://www.npmjs.com/package/http-server): `npx http-server`

## Technologies Used

- HTML5
- CSS3 (with custom animations, transitions, and advanced effects)
- JavaScript (vanilla)
- AOS (Animate On Scroll) library
- Typed.js for dynamic text animations
- Chart.js for skills radar visualization
- Font Awesome for icons
- Google Fonts (Space Grotesk)

## Browser Compatibility

This website is compatible with all modern browsers including:

- Chrome (and Chromium-based browsers)
- Firefox
- Safari
- Edge

## License

Feel free to use this template for your personal portfolio. Attribution is appreciated but not required.