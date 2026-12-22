# Publishing on GitHub Pages

1. On github.com click **New repository**, name it (e.g. `techfest-2027`), set it Public, and create it.
2. Upload this folder's contents (`index.html`, `css/`, `images/`) with **Add file → Upload files**,
   or from a terminal:
   ```
   git init
   git add .
   git commit -m "Add TechFest 2027 website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/techfest-2027.git
   git push -u origin main
   ```
3. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
4. After a minute, open `https://<your-username>.github.io/techfest-2027/` and test the links, image and layout.
