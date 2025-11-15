# Frontend Mentor - Expenses chart component solution

This is my solution to the [Expenses chart component challenge](https://www.frontendmentor.io/challenges/expenses-chart-component-e7yJBUdjwt) on Frontend Mentor.
The goal of this challenge is to build a responsive chart component using real JSON data and create accurate hover/active states, matching the provided design as closely as possible.

---

## 📌 Overview

### ✔️ The challenge

Users should be able to:

- View the bar chart and hover each bar to see the correct amount.
- See the highest value highlighted in a different color.
- View the optimal layout depending on their device’s screen size.
- See hover states for all interactive elements.
- **Bonus:** Load bar values dynamically using the provided JSON file.

---

### 📸 Screenshot

#### Mobile (375px)

![Mobile screenshot](./screenshots/mobile.png)

#### Desktop (1440px)

![Desktop screenshot](./screenshots/desktop.png)

---

### 🔗 Links

- **Solution URL:** https://your-solution-url.com
- **Live Site URL:** [https://musical-sunburst-895223.netlify.app/](https://musical-sunburst-895223.netlify.app/)

---

## 🚀 My process

### 🛠 Built with

- Semantic HTML5
- CSS custom properties
- Flexbox
- Mobile-first workflow
- JavaScript (ES6+)
- Fetch API + JSON data
- Dynamically generated DOM elements

---

### 🧠 What I learned

A big part of this challenge was manipulating data and scaling bar heights proportionally.
Here’s a snippet I’m proud of:

```js
const maxAmount = Math.max(...expenses.map((e) => e.amount));

const heightPercent = (expense.amount / maxAmount) * 100;
bar.style.height = `${heightPercent}%`;
```

Another highlight was creating the bars, tooltips, and applying the active state dynamically:

```js
bar.className =
  expense.amount === maxAmount ? 'chart__bar chart__bar--max' : 'chart__bar';
```

I also practiced responsive design using a clean mobile-first CSS structure and media queries.

## 🔄 Continued development

In future projects, I want to continue improving:

Writing cleaner, more reusable JavaScript components.

Better organizing CSS using BEM or utility classes.

Implementing animations to make UI components feel more dynamic.

Using CSS clamp() for smoother scaling without media queries.

## 📚 Useful resources

- MDN - Fetch API
- CSS Tricks - Flexbox Guide
- Frontend Mentor Discord community

These were helpful for reinforcing concepts I applied here.

## 👤 Author

- Website - [Expenses chart component](https://musical-sunburst-895223.netlify.app/)
- Frontend Mentor – @[javiIT10](https://www.frontendmentor.io/profile/javiIT10)
- GitHub – @[javiIT10](https://github.com/javiIT10)
