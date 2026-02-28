<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/30743553-bbd0-42af-abe0-2805cc3207fa

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy on Vercel

1. Push your code to GitHub (or connect another Git provider).
2. Go to [vercel.com](https://vercel.com) and import this repository.
3. Vercel will detect the Vite project and use the settings in `vercel.json`. Click **Deploy**.
4. (Optional) If you add features that need `GEMINI_API_KEY`, set it in **Project → Settings → Environment Variables** on Vercel.
