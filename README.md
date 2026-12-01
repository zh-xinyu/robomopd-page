# RoboMOPD project page

This directory is a complete static GitHub Pages site. The paper, method diagrams, learning curves and example frames are presented as static HTML with self-hosted Inter. All local paths are relative. Opening the page requires no build or package installation. JavaScript only enables citation copying and the optional public paper and code links.

## Preview

Open `index.html` in a browser. To preview it over HTTP, run the following command from the directory containing this README and open `http://localhost:8000/`.

~~~bash
python3 -m http.server 8000 --bind 127.0.0.1
~~~

## Publish on GitHub Pages

Create an empty public repository under the GitHub account or organization that should own the project's web address. The examples use the name `robomopd-page`. Run the commands from the website directory containing `index.html`.

If starting from the release ZIP, extract it and make the first commit. The prepared website checkout already has this commit.

~~~bash
git init -b main
git add .nojekyll README.md index.html styles.css page.js release.js assets/
git commit -s -m "feat: add RoboMOPD project page"
~~~

Use the new repository's clone URL in place of the example below.

~~~bash
git remote add origin https://github.com/OWNER/robomopd-page.git
git push -u origin main
~~~

In the GitHub repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, then click **Save**. Once deployment finishes, **Visit site** opens the public address. With the example repository name it is `https://OWNER.github.io/robomopd-page/`. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

To update the live page, edit this checkout and push a new commit to `main`. GitHub redeploys at the same address. You can check each deployment in the repository's **Actions** tab.

## Add the public paper and code

Set `paper` in `release.js` to the public arXiv abstract URL when the preprint is available. Set `code` to the training-code repository when it is public. The page shows each link independently once a valid HTTPS address is present. Update the citation in `assets/robomopd.bib` and its displayed copy in `index.html` with the official year and arXiv identifier at release.

For the signed public manuscript, place the final project URL below the author affiliations on page one. Its **Code** button can later point readers to the released implementation.

## Research assets

- The desktop overview reproduces the paper’s framework figure with its two print-only cross-references omitted. The narrow-screen layout uses the paper’s portrait problem-setup figure so labels stay readable. The **Method figure PDF** link opens the complete training diagram at either size.
- The Method section includes the analytic KL loss and the paper’s allocation and reuse panels. The current abstract follows the manuscript.
- The results table compares interval averages on RoboTwin (rounds 15–40) and LIBERO (rounds 20–80). The curves cover rounds 0–40 and 0–80. Both metrics use two training seeds. The downloadable CSV contains all plotted means and sample standard deviations.
- The qualitative examples contain terminal stills from three matched policies per benchmark. The RoboTwin episode uses the paper’s terminal camera crop and corner annotations. The LIBERO task uses the same terminal crop for all policies. Links below the stills open the original silent recordings.
- Inter 4.1 is self-hosted, with its SIL Open Font License in `assets/fonts/Inter-OFL.txt`.
