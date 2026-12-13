# AmazonX – Product Requirements Document

## Overview
AmazonX is a minimal Amazon-inspired e-commerce platform built using:

Frontend: Next.js  
Backend: Spring Boot  
Database: MySQL

The goal is to create a clean, modern shopping experience while demonstrating full-stack system design.

The interface must prioritize simplicity and usability while supporting core e-commerce functionality.

---

## Core Features

### Product Browsing
Users can:
- Browse products
- View product details
- Search products
- Filter by category

### Shopping Cart
Users can:
- Add products to cart
- Update quantity
- Remove products
- View total price

### Checkout
Users can place orders through a simple checkout process.

### Verified Buyer Reviews
Only users who purchased a product can leave reviews.

Each review displays:
- Rating
- Comment
- Verified buyer badge

### Low Stock Alerts
If product stock < 5, the product page should display:

"Only X items left"

### Price Drop Alerts
Users can subscribe to be notified when a product price decreases.

---

## Goals

1. Clean minimalist UI
2. Functional full-stack architecture
3. Demonstrate database design
4. Demonstrate REST API integration

---

## Target Users

Primary: Online shoppers  
Secondary: Admin managing products