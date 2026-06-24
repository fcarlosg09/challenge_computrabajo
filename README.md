# Computrabajo Challenge - React Native (Expo) Job App

This project is a mobile application built with **React Native (Expo)** that consumes the Remotive Jobs API to display remote job listings. It includes search, filters, favorites persistence, and a detailed job view.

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
- Handles:
  - Loading state
  - Error state
  - Empty results state

---

### 🔎 Search
- Search jobs by:
  - Job title
  - Company name
- Instant filtering while typing

---

### 🏷️ Filters
- Filter jobs by:
  - Category (from `/categories` endpoint)
  - Job type (full-time, contract, etc.)
- Combined filters with search
- Modal-based UI for better UX

---

### ❤️ Favorites
- Add / remove jobs from favorites
- Favorites persist using AsyncStorage
- Dedicated Favorites screen
- Visual indicator for saved jobs
- Counter badge in Home screen

---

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
  - Full HTML description rendered with `react-native-render-html`

- Actions:
  - Save / remove favorite
  - Apply to job (opens external URL using Linking)
  - Share job using native Share API
  - Navigate back

---

### 🔄 Pull to Refresh
- Refresh job list manually
- Clears filters and reloads data from API
- Improves UX with fresh data

---

## 🧱 Tech Stack

- React Native (Expo)
- TypeScript
- Zustand (state management)
- AsyncStorage (local persistence)
- React Navigation (native stack)
- react-native-safe-area-context
- react-native-render-html
- Expo APIs:
  - Linking
  - Share
- Ionicons
- Remotive API

---

## 🌐 API Reference

Jobs API:  
https://remotive.com/api/remote-jobs  

Categories API:  
https://remotive.com/api/remote-jobs/categories  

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

## 🚀 Getting Started (Expo)

### 1. Clone repository

git clone https://github.com/fcarlosg09/challenge_computrabajo.git 
cd ComputrabajoChallenge  

---

### 2. Install dependencies

npm install  

---

### 3. Start Expo project

npx expo start  

---

### 4. Run on device

#### 📱 Expo Go (recommended)
- Install **Expo Go** from Play Store or App Store
- Scan QR code from terminal

#### 💻 Android Emulator
npx expo run:android

#### 🍎 iOS Simulator (Mac only)
npx expo run:ios

---

## ⚙️ State Management

- Zustand is used for global state:
  - Jobs
  - Search
  - Filters (category, job type)
  - Favorites
  - Loading & error states

- Favorites persistence:
  - zustand persist middleware
  - AsyncStorage

---

## 💡 Key Highlights

- Built with Expo for fast development
- Clean and modular architecture
- Reusable components (JobCard, Filters, Modal)
- Optimized filtering logic
- Persistent favorites system
- Smooth UI animations
- Separation of concerns (API / Store / UI)

---

## 📦 Scripts

npx expo start  
npx expo run:android  
npx expo run:ios  

---