# 🍔 Jimmy's Diner

A simple food ordering application built with **HTML, CSS, and JavaScript** to practice fundamental JavaScript concepts such as DOM manipulation, event handling, dynamic rendering, and state management.

## 📸 Preview

Users can:

- Browse menu items
- Add items to their order
- Remove items from their order
- View the total price
- Complete an order
- Enter payment details
- Receive an order confirmation message

---

## 🚀 Features

### Menu Rendering
- Menu items are dynamically generated from JavaScript data.
- Each item displays:
  - Image
  - Name
  - Ingredients
  - Price

### Order Management
- Add items to the cart using the **"+"** button.
- Remove individual items from the order.
- Automatically updates:
  - Order list
  - Total price

### Checkout Flow
- "Complete Order" button opens a payment modal.
- Form validation using HTML input attributes.
- Displays an order confirmation message after payment submission.

### Responsive Layout
- Clean and centered design.
- Uses Flexbox for layout management.

---

## 🛠️ Concepts Practiced

### JavaScript
- ES6 Modules (`import/export`)
- Event Delegation
- DOM Manipulation
- Dynamic HTML Rendering
- Array Methods:
  - `forEach()`
  - `filter()`
  - `push()`
  - `splice()`
- Form Handling
- State Management
- Template Literals

### HTML
- Semantic Structure
- Forms & Validation
- Data Attributes

### CSS
- Flexbox
- Modal Design
- Responsive Centered Layout
- Custom Styling

---

## 📂 Project Structure

```text
project-folder/
│
├── index.html
├── index.css
├── index.js
├── data.js
│
└── images/
    ├── header-image.png
    └── ...
```

---

## ⚙️ How It Works

1. Menu items are loaded from `data.js`.
2. Clicking the **+** button adds an item to the order.
3. The order section is rendered dynamically.
4. Users can remove items from the order.
5. The total price is calculated automatically.
6. Clicking **Complete Order** opens the payment form.
7. Submitting the form:
   - Hides the modal
   - Clears the order
   - Displays a success message.

---

## 🎯 Learning Goals

This project was created to strengthen understanding of:

- Dynamic UI rendering
- Working with arrays of objects
- Managing application state
- Handling user interactions
- Building interactive interfaces without frameworks

---

## 📚 Future Improvements

- Quantity selector for each item
- Store orders using Local Storage
- Better form validation
- Mobile responsiveness
- Order summary with item quantities
- Animations and transitions
- Backend integration for real payments

---

## 🧑‍💻 Author

Built as a JavaScript practice project while learning front-end web development.

---

**Tech Stack:** HTML • CSS • JavaScript (Vanilla JS)
