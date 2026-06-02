# Hw3-EWD

## Study group and Peer Tutoring Hub

This project was developed as part of the **EWD (Web Design) course**.  
It started as HW1 and was progressively extended in HW2 and HW3.


## Repository Structure

The website contains multiple pages:

- `index.html` - Home page
- `about.html` - Information about the platform
- `overview.html` - Features and study areas
- `data.html` - Study schedules (tables)
- `chatbot.html` - Interactive chatbot
- `contact.html` - Feedback/contact form
- `portfolio.html` - Study project submission system (HW3 extension)

Stylesheets:
- `style.css` - Main stylesheet
- `overview.css` - CSS for overview page
- `chatbot.css` - CSS for chatbot page
- `portfolio.css` - CSS for portfolio page

Scripts:
- `chatbot.js` - JS for chatbot page
- `portfolio.js` - JS for portfolio page

Other:
- `card.html`, `card.css` - Business card page
- car.jpg - Image used for the business card page

- figma.png - Image which represents the Figma authentication UI 
- figma-auth.css - Exported CSS from Figma authentication UI  
- proof.png - Screenshot showing reusable styles in Figma

- `specificity.html`, specificity.txt — CSS specificity exercises


## Accessibility & Performance

Accessibility:
- Skip link for keyboard navigation
- Semantic HTML structure (header, nav, main, section, article)
- Proper heading hierarchy (h1 → h2 → h3)
- Accessible forms (label, fieldset, legend, error messages)
- Accessible tables (caption, thead, tbody, scope)
- Visible focus states for interactive elements

Performance:
- Images use lazy-loading (loading="lazy")
- JavaScript uses efficient DOM manipulation (elements created and appended dynamically)
- CSS is split into multiple files for better maintainability
- Minimal inline CSS to reduce overhead


## Lighthouse Scores

The project was tested using Google Lighthouse on both desktop and mobile devices.

### Desktop
- Performance: 100
- Accessibility: 96
- Best Practices: 100
- SEO: 90

### Mobile
- Performance: 100
- Accessibility: 96
- Best Practices: 100
- SEO: 90
