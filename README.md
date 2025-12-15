# Xihawks Mini E-commerce App

A React Native Mini E-commerce Product Listing Application built for the Xihawks React Native Developer Technical Assessment.

## 📱 Overview

This application demonstrates a complete e-commerce experience with product listing, search, filtering, cart management, and checkout functionality. The app is built using React Native with TypeScript, Redux Toolkit for state management, and integrates with the DummyJSON API.

## ✨ Features

### Core Features

- **Product Listing Screen**
  - Display products in a responsive grid and list layout
  - Show product image, title, price, and rating
  - Search functionality across product titles
  - Category-based filtering
  - Pull-to-refresh functionality

- **Product Detail Screen**
  - Detailed product information display
  - Multiple product images with swipe/zoom capability
  - Add to cart functionality
  - Product rating and stock information

- **Cart Management**
  - Shopping cart with add/remove items
  - Update item quantities
  - Real-time total price calculation
  - Cart badge indicator

- **Checkout Screen**
  - Order summary with itemized list
  - Complete checkout form (shipping and payment information)
  - Order total calculation with tax and shipping

### Bonus Features

- ✅ **Performance Optimization**: Uses React.memo, useMemo, and useCallback for optimized rendering
- ✅ **Error Handling**: Comprehensive error boundaries and user-friendly error messages
- ✅ **Loading States**: Loading indicators for all API calls
- ✅ **Network Status**: Detects offline/online status and shows appropriate UI

## 🛠️ Technical Stack

- **React Native**: 0.80.0
- **TypeScript**: 5.0.4 (Mandatory)
- **State Management**: Redux Toolkit (@reduxjs/toolkit)
- **Navigation**: React Navigation (Native Stack & Bottom Tabs)
- **API Client**: Axios
- **Storage**: AsyncStorage (@react-native-async-storage/async-storage)
- **Network**: NetInfo (@react-native-community/netinfo)
- **Image Viewing**: react-native-image-viewing

## 📡 API Integration

**Selected API**: [DummyJSON](https://dummyjson.com)

- **Base URL**: `https://dummyjson.com`
- **Features Used**:
  - Product listing

### API Endpoints Used

- `GET /products?limit=100` - Get all products


## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- React Native development environment set up
  - For Android: Android Studio and Android SDK
  - For iOS: Xcode (macOS only)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd XihawksMiniEcommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **iOS Setup** (macOS only)
   ```bash
   cd ios
   pod install
   cd ..
   ```

### Running the App

1. **Start Metro Bundler**
   ```bash
   npm start
   # or
   yarn start
   ```

2. **Run on Android**
   ```bash
   npm run android
   # or
   yarn android
   ```

## 🏗️ Architecture & Design Decisions

### State Management

- **Redux Toolkit** is used for global state management
- One main slices:
  - `cartSlice`: Manages shopping cart items and quantities

### Offline Support

- Network status is monitored using NetInfo
- App shows offline banner when network is unavailable

### Performance Optimizations

- **React.memo**: Used for product cards and other list items
- **useMemo**: Used for expensive calculations (cart totals, filtered products)
- **useCallback**: Used for event handlers to prevent unnecessary re-renders
- **FlatList**: Used for efficient list rendering with proper keyExtractor

### Code Quality

- **TypeScript**: Full type safety throughout the application
- **Error Boundaries**: Catches and handles React errors gracefully
- **Loading States**: All async operations show loading indicators
- **Error Handling**: User-friendly error messages
- **Code Organization**: Clear separation of concerns

## 🎨 UI/UX Features

- Modern, clean interface design
- Smooth animations and transitions
- Responsive layout for different screen sizes
- Intuitive navigation flow
- Clear visual feedback for user actions
- Accessible color contrast in light themes

## 📱 Screenshots

The app includes:
- Product listing with grid view
- Product detail with image gallery
- Shopping cart with quantity management
- Checkout form with validation

## ⏱️ Time Spent

Approximately **12-15 hours** including:
- Project setup and architecture design
- Feature implementation
- UI/UX design and styling
- Documentation


## 👤 Developer Notes

- All required features have been implemented
- Code follows React Native best practices
- TypeScript is used throughout for type safety
- Error handling and loading states are implemented
- The app is ready for APK generation and testing

---
