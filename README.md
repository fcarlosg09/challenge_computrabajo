# Computrabajo Challenge - React Native Job App

This project is a mobile application built with React Native that consumes the Remotive Jobs API to display remote job listings. It includes search, filters, favorites persistence, and a detailed job view.

---

## 🚀 Features

### 📄 Job Listing
- Displays remote job listings from API
- Each job shows:
  - Company logo
  - Job title
  - Company name
  - Location
  - Publication date
  - Job type
- Handles loading, error, and empty states

### 🔎 Search
- Search jobs by job title or company name
- Instant filtering while typing

### 🏷️ Filters
- Filter jobs by category (from `/categories` endpoint)
- Filter jobs by job type (full-time, contract, etc.)
- Combined filtering with search
- Modal-based UI for better UX

### ❤️ Favorites
- Add or remove jobs from favorites
- Favorites persist using AsyncStorage
- Dedicated Favorites screen
- Visual indicator for saved jobs
- Counter badge in Home screen

### 📱 Job Detail Screen
- Full job information:
  - Company logo
  - Job title
  - Company name
  - Location
  - Category
  - Job type
  - Salary (if available)
  - Publication date
  - Full HTML description (rendered properly)

- Actions:
  - Save / remove favorite
  - Apply to job (external link)
  - Share job
  - Navigate back

### 🔄 Pull to Refresh
- Refresh job list manually
- Clears filters and reloads data from API

---

## 🧱 Tech Stack

- React Native (Expo)
- TypeScript
- Zustand (state management)
- AsyncStorage (local persistence)
- React Navigation (stack navigation)
- react-native-render-html
- Ionicons
- Remotive API

---

## 🌐 API Reference

Jobs API: https://remotive.com/api/remote-jobs  
Categories API: https://remotive.com/api/remote-jobs/categories  

---

## 🏗️ Project Structure

src/
├── components/
├── screens/
│   ├── Home/
│   ├── Detail/
│   ├── Favorites/
├── store/
├── services/
├── endpoints/
├── types/
├── utils/

---

## 🚀 Getting Started

### 1. Clone repository
git clone https://github.com/fcarlosg09/challenge_computrabajo.git
cd computrabajo-challenge

### 2. Install dependencies
npm install

or
yarn install

### 3. Start project
npm run start

### 4. Run on device

Expo Go:
- Install Expo Go app
- Scan QR from terminal

Android:
npm run android

iOS (Mac only):
npm run ios

---

## ⚙️ State Management

- Zustand manages:
  - Jobs data
  - Search state
  - Filters (category, job type)
  - Favorites
  - Loading and error states

- Favorites persistence:
  - zustand persist middleware
  - AsyncStorage

---

## 💡 Key Highlights

- Clean modular architecture
- Reusable components
- Optimized filtering logic
- Persistent favorites system
- Smooth UI interactions
- Separation of concerns (API / Store / UI)

---

## 📦 Scripts

npm run start  
npm run android  
npm run ios  
npm run web  

---