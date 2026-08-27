# AC2C AI Assistant A sleek, cyber-themed full-stack AI agent
 web interface powered by Google's Gemini models, built for
  the All Things Agentic Hackathon.

 --- ## Architecture Diagram The system architecture flows 
 cleanly from the client-side user interface to the serverless backend deployment and Google's generative
  models: [ User Browser (HTML5/CSS3 Cyber UI) ] -> [ Node.
  js / Express Backend (Serverless / Vercel Deployment) ] -> 
  [ Google Gemini Model (gemini-3.6) ]

  --- ## Spin-up Instructions Follow these step-by-step
   instructions to set up and run the project locally: ### 1. 
   Prerequisites - Node.js (v18 or higher recommended) - npm 
   (Node Package Manager) - A valid Google Gemini API Key 
   
  ### 2. Local Setup & Execution 1. Clone the repository: git
 clone https://github.com/meroashraf002100-coder/ai-agent-v2.
 git && cd ai-agent-v2 2. Install dependencies: npm install
  3. Configure Environment Variables: Create a .env file with
   GEMINI_API_KEY=your_actual_api_key_here and PORT=3000 4.
    Run the application locally: node server.js 5. Access the
     application: Open your browser and navigate to http://
     localhost:3000 