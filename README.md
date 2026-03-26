# Taskify 🚀
> A smart AI-powered To-Do app that cleans your input and auto-categorizes tasks.

## ✨ Features
1 **AI Smart Input** — type messy like "buy mlk tmrw" → AI converts to "Buy Milk Tomorrow"
2 **AI Auto Categorization** — tasks are automatically tagged like 🛒 Shopping, 📚 Study, 💪 Health
3 **Persistent Storage** — tasks saved in localStorage, survive page refresh
4 **Mark as Done** — click any task to strikethrough it
5 **Delete Tasks** — click ✕ to remove a task

## 🛠️ Tech Stack
1- HTML + CSS -> Frontend UI 
2- Vanilla JavaScript -> DOM manipulation, localStorage 
3- Node.js + Express -> Backend server 
4- Groq API (LLaMA 3.3) -> AI smart input + categorization 
5- dotenv -> Secure API key management 

## 💡 How it works
User types "finish hw"
        ↓
AI cleans it → "Finish Homework"
AI categorizes → "📚 Study"
        ↓
Task saved to localStorage

## 🔑 Get Groq API Key
1. Go to console.groq.com
2. Sign up for free
3. Create an API key
4. Paste it in your `.env` file

## 🚀 How to Run Locally
1. Clone the repository
```bash
   git clone https://github.com/sakshi2025-str/Taskify.git
   cd Taskify
```
2. Install dependencies
```bash
   npm install
```
3. Create `.env` file
```
   GROQ_API_KEY=your_groq_api_key_here
```
4. Run the server
```bash
   node server.js
```
5. Open in browser
   http://localhost:3000