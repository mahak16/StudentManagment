# React + Vite

# EduManage – Student Management Dashboard

This project, **EduManage**, is a simple yet functional student management dashboard built using **React** and **Vite**. The main goal of this project was to create a responsive and user-friendly interface where student data can be viewed, searched, and added easily. This project was part of my vocational training assignment.

---

## Overview

EduManage helps manage student records in a clean and structured way. The app fetches dynamic data from an API and presents it in a searchable table format. Users can also add new students using a modern form. The interface is designed to be responsive and works well on mobile, tablet, and desktop screens.

---

## Pages & Components

### 1. **Navbar**
- Displays the project logo, navigation links, user profile, and total students count.
- Includes a dark/light mode toggle using `Heroicons`.
- Responsive layout ensures proper display on smaller screens.

### 2. **Dashboard**
- A simple overview page showing quick statistics (like total students) and general information.
- Acts as the landing page of the project.

### 3. **StudentList**
- Displays a **searchable table** of students with columns: **Student, ID, Course, Status**.
- Shows only the first 4 records by default with a **“View Full Table”** button for navigation.
- Search bar includes a search icon and filters results dynamically.
- Designed to be clean, professional, and responsive.

### 4. **FullStudentList**
- Displays the **complete table of students**.
- Search functionality remains to help filter large datasets.
- Includes a **Back to Dashboard** button for smooth navigation.
- Implements **scroll-to-top** behavior when entering this page.

### 5. **AddStudentForm**
- A responsive form to **add new students**.
- Fields include: First Name, Last Name, Email, Phone Number, Date of Birth, Course, Address.
- Uses a **two-column layout** for better structure, with Address occupying full width.
- Includes icons next to the heading and form buttons for better UI experience.
- Buttons have plus and cross icons for Add and Cancel actions.

---

## Features

- Dynamic fetching of student data from [https://dummyjson.com/users](https://dummyjson.com/users)  
- Searchable and responsive student table  
- Add new students with a clean form  
- Dark/Light mode toggle  
- React Router for smooth page navigation  
- Scroll-to-top functionality on page navigation  

---

## Technologies Used

- **Frontend:** React.js, Vite  
- **Styling:** Tailwind CSS (v4)  
- **Routing:** React Router DOM  
- **Icons:** Heroicons  
- **Data:** Dummy JSON API  

---
## Screenshots

### Dashboard
![Dashboard Screenshot](studentManagment/src/assets/DashBoard.png)

### Student List
![Student List Screenshot](studentManagment/src/assets/StudentList.png)

### New Student 
![New Student form Screenshot](studentManagment/src/assets/newStudent.png)
