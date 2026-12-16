# Red Bull cartoon landing page

[Open the live page](https://redbull.apoorvdarshan.com) · [View the source](https://github.com/apoorvdarshan/redbull)

I reimagined [Red Bull’s cartoons page](https://www.redbull.com/in-en/cartoons) as a fitness-themed scene above a city skyline. I drew the characters and used HTML, CSS and vanilla JavaScript to give each one a different rhythm.

Watch the clouds for a flying visitor. **Click anywhere to start the background music.** The header is a design mockup; only the GitHub link opens another page.

| Red Bull’s original page | My version |
| --- | --- |
| ![Screenshot of Red Bull’s cartoons page](assets/redbull-original.png) | ![Fitness landing page with cartoon characters above the city](assets/my-version.png) |

## See it in motion

https://github.com/user-attachments/assets/4b3f3f16-35d9-45fb-88c0-911d17c0dd9f

## Try it locally

Clone the repository and open `index.html` in a browser. There’s no build step. If you prefer a local server, use Python 3:

```sh
git clone https://github.com/apoorvdarshan/redbull.git
cd redbull
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000. The header icons load from cdnjs, and the public visitor counter stays hidden locally.

## Play with the animation

- **Cloud speed:** In [style.css](style.css), change the `.cloud-1` animation duration from `50s` to `10s` and reload. The other six clouds keep their own speeds.
- **Character movement:** In [app.js](app.js), change `translateY(-10px)` to `translateY(-20px)` to double the height of each bounce. The three characters complete a cycle in 3, 3.5 and 4 seconds.
- **Artwork:** [index.html](index.html) layers the sky, characters and skyline using images from [assets](assets/).

---

Created by [Apoorv Darshan](https://github.com/apoorvdarshan) for design practice. This independent project has no affiliation with Red Bull. Feedback and forks are welcome.

[MIT License](LICENSE)
