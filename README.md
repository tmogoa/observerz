# EduSoft 👀

Interactive web application for learning the **Observer Design Pattern**.

**COS750 Assignment 3 - Group Project**  
University of Pretoria - Department of Computer Science

---

## 📋 About

**EduSoft** is an educational tool designed to help COS214 students understand and master the Observer Design Pattern through:
- 🎯 Interactive pattern demonstrations
- 📚 Modular learning path (Core → Extensions)
- ✅ Progressive assessments with smart feedback
- 💻 Real-world C++ code examples
- 🎮 Gamification elements (leaderboard, progress tracking)

---

## 👥 Team Members

- Thando
- Kago
- Mulisa
- Given
- Neo
- Tony
- Bob

---

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **Material-UI (MUI)** - UI component library
- **React Router** - Client-side routing
- **Emotion** - CSS-in-JS styling

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

### Clone the Repository
```bash
# Clone the repo
git clone https://github.com/Mulisa-Musehane/observerz.git

# Navigate to project folder
cd observerz
```

### Install Dependencies
```bash
# Install all required packages
npm install
```

This will install:
- React and React DOM
- Material-UI components
- React Router
- MUI Icons
- Emotion (styling)

### Run the Application
```bash
# Start the development server
npm start
```

The app will automatically open in your browser at **http://localhost:3000**

If it doesn't open automatically, manually navigate to:
```
http://localhost:3000
```

### Build for Production
```bash
# Create optimized production build
npm run build
```

The production-ready files will be in the `build/` folder.

---

## 🔀 Git Workflow

### Branch Strategy
1. Create a feature branch, branching off dev: `git checkout -b feat/your-feature`
2. Commit changes: `git commit -m "add your feature"`
3. Push to branch: `git push origin feat/your-feature`
4. Create Pull Request for review into dev

---

## 📁 Project Structure
```
observerz/
├── public/              # Static files
├── src/
│   ├── components/      # Reusable components
│   │   ├── common/      # Shared components (Navbar, etc.)
│   │   ├── patterns/    # Observer pattern demos
│   │   ├── lessons/     # Learning modules
│   │   └── assessment/  # Quiz components
│   ├── pages/          # Main pages
│   ├── utils/          # Helper functions
│   ├── theme/          # MUI theme config
│   ├── App.jsx         # Main app component
│   └── index.js        # Entry point
├── docs/               # Documentation
│   ├── SE_Approach.md
│   ├── ID_Approach.md
│   └── GenAI_Usage.md
├── .gitignore
├── package.json
└── README.md
```

---

## 🎯 Features

### Core Learning Module
- Introduction to Observer Pattern
- Problem statement and motivation
- Simplest implementation example
- Basic terminology

### Extension Modules
1. Different Subscriber Types
2. Different Publisher Types
3. Push vs Pull Models
4. Delegation
5. Composition over Inheritance
6. Context/Terminology Switching
7. Real-world Applications

### Interactive Features
- **Visual Demonstrations** - See the pattern in action
- **Code Exercises** - Fill-in-the-gaps to full implementation
- **Smart Hints** - Context-aware help system
- **Progress Tracking** - Monitor your learning journey
- **Leaderboard** - Compare with peers
- **Dark Mode** - Easy on the eyes

---

## 📚 Documentation

Detailed documentation is available in the [`docs/`](./docs) folder:

- **[Software Engineering Approach](./docs/SE_Approach.md)** - Technical design and architecture
- **[Instructional Design Approach](./docs/ID_Approach.md)** - Pedagogical approach and learning theories
- **[GenAI Usage](./docs/GenAI_Usage.md)** - Documentation of AI tools used

---

## 🧪 Testing
```bash
# Run tests (iffff we do do it implemented)
npm test
```

---

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```bash
# Kill the process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or run on a different port
PORT=3001 npm start
```

### Module Not Found Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### npm Audit Vulnerabilities
The vulnerabilities shown are in dev dependencies (react-scripts) and don't affect the production build. You can safely ignore them for our project.

---

## 🎨 Design Pattern Focus

**Observer Pattern** from *Design Patterns: Elements of Reusable Object-oriented Software* by Gamma et al. (1995)

The Observer pattern defines a one-to-many dependency between objects so that when one object changes state, all its dependents are notified and updated automatically.

---

## 📖 References

- Gamma, E., Helm, R., Johnson, R., & Vlissides, J. (1995). *Design Patterns: Elements of Reusable Object-oriented Software*. Addison-Wesley.
- Marshall, L., & Pieterse, V. (2015). *Tackling Design Patterns*. https://www.cs.up.ac.za/cs/lmarshall/TDP/TDP.html
- Huston, V. Design Patterns. http://www.vincehuston.org/dp/

---
