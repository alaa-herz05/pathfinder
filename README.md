<p align="center">
  <img src="assets/banner.svg" alt="Pathfinder: AI Pathfinder in Video Games" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Course-Artificial%20Intelligence%20(508352)-1C1411?style=for-the-badge" alt="Course">
  <img src="https://img.shields.io/badge/Algorithms-Greedy%20Best--First%20%7C%20A*-1F7A3C?style=for-the-badge" alt="Algorithms">
  <img src="https://img.shields.io/badge/Built%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-F6BE2C?style=for-the-badge&labelColor=1C1411" alt="Stack">
</p>

<p align="center">
  <img src="assets/pacman.svg" alt="Pac-Man" width="84">
  <img src="assets/blinky.svg" alt="Blinky" width="84">
  <img src="assets/pinky.svg" alt="Pinky" width="84">
  <img src="assets/inky.svg" alt="Inky" width="84">
  <img src="assets/clyde.svg" alt="Clyde" width="84">
  
</p>

## About the project

**Pathfinder** is an interactive, educational web project for the Artificial Intelligence course. It studies **how an enemy finds the main character in a maze**, using the Pac-Man maze as the test environment.

Pac-Man, the **main character**, wanders randomly and eats pellets. The **enemies** must find him, and because he keeps moving they plan a new route after every step. Two informed search algorithms compete to produce that route:

| System | Algorithm | Enemy | Priority function |
| --- | --- | --- | --- |
| 1 | Greedy Best-First Search | Blinky (red) | `f(n) = h(n)` |
| 2 | A* Search | Pinky (pink) | `f(n) = g(n) + h(n)` |

The project answers three questions: which algorithm is **faster**, which is **complete**, and which is **optimal**.

## Live demo

Open the project online: `https://<your-username>.github.io/pathfinder-ai-pacman/`

To enable it, go to **Settings > Pages**, choose the `main` branch and the root folder, then save.

## Features

- **Duel mode.** Two identical copies of the maze run side by side. Pac-Man follows exactly the same random path in both, Blinky hunts him with Greedy and Pinky hunts him with A*. A live scoreboard shows who caught him first, the steps to catch, the nodes expanded, the route length and the planning time.
- **Play yourself.** Steer Pac-Man with the arrow keys, W, A, S, D, a swipe on the phone or on-screen buttons while Blinky (Greedy) and Pinky (A*) hunt you in the same maze, with live statistics for both enemies.
- **Algorithms view.** Both algorithms search the same maze at once. Play the search, drag the step slider, or step forward and back to see the explored tiles, the frontier and the route form.
- **Interactive maze.** Move the enemy, move Pac-Man or draw walls, then hover over any tile to read its `h`, `g` and `f` values.
- **Vintage cartoon theme.** A 1930s cartoon look with ink outlines, aged paper, film grain and hand-drawn characters.
- **Installable app.** Works offline as a Progressive Web App.

### The arena (duel mode)

<p align="center">
  <img src="assets/arena.svg" alt="Blinky hunts Pac-Man with Greedy and Pinky hunts him with A*" width="100%">
</p>

In this example the enemy starts at the top right and Pac-Man waits at the bottom. Greedy expanded 44 tiles and walked a 33-move route, while A* expanded 63 tiles and walked the shortest route of 21 moves.

### Greedy versus A* on the same route

<p align="center">
  <img src="assets/compare.svg" alt="Greedy explores 32 tiles and finds a 25 move route, A* explores 35 tiles and finds a 15 move route" width="100%">
</p>

Greedy expanded fewer tiles (32 against 35) but walked a route 10 moves longer (25 against 15). A* explored slightly more and returned the shortest route.

## How the algorithms work

**Greedy Best-First Search** always opens the tile that looks closest to Pac-Man and ignores the distance already walked. It is fast but can be misled by walls.

**A\* Search** adds the real cost so far, `g(n)`, to the estimate `h(n)`. It balances progress against distance left and returns a shortest route when the heuristic never overestimates.

Both use the same heuristic, the Manhattan distance, on a four-direction grid:

```
h(n) = |x_n - x_pacman| + |y_n - y_pacman|
```

## Which one is faster, complete and optimal?

| Criterion | Greedy Best-First | A* |
| --- | --- | --- |
| Complete | Yes, on this finite maze, because explored tiles are never reopened | Yes, with positive step costs |
| Optimal | No, the route can be longer than the shortest | Yes, the Manhattan heuristic never overestimates |
| Faster to compute | Yes, fewer nodes expanded on long routes | No, explores until the route is proven shortest |
| Faster to catch Pac-Man | No, longer routes | Yes, shorter routes |
| Time on this maze | O(V log V) | O(V log V) |
| General worst case | O(b^m) | Exponential in the solution depth |
| Memory | O(V) | O(V) plus a g value per tile |

`V` is the number of tiles, `b` the branching factor and `m` the maximum depth.

### Measured results (2,000 hunting rounds)

| Measure | Greedy (Blinky) | A* (Pinky) |
| --- | --- | --- |
| Steps to catch Pac-Man (average) | 25.3 | 21.7 |
| Rounds caught first | 337 | 980 (683 ties) |
| Plans longer than the shortest route | 26.3% | 0% |
| Nodes expanded on the first, long plan | 25.9 | 33.3 |
| Route length of the first plan (moves) | 22.0 | 18.3 |
| Nodes expanded per plan (average) | 14.5 | 14.6 |

Both algorithms found a route in every case where one existed (5,000 random maps, 0 disagreements), so both are **complete**. Only A* always returned the shortest route, so only A* is **optimal**.

**Conclusion.** Greedy is cheaper to compute on long routes, both are complete, and only A* is optimal. For an enemy that hunts a moving main character, the shortest route catches him sooner, so **A* is the better choice overall**.

## Fair comparison

Both systems run under identical conditions:

- the same maze, the same enemy start tile and the same Pac-Man path in both copies
- the same movement rules (four directions, cost of one per move)
- the same Manhattan heuristic
- the same hardware and testing conditions

They are compared on **nodes expanded**, **route length**, **planning time** and **steps to catch Pac-Man**.

## Research questions

1. Which algorithm finds a valid path faster: Greedy Best-First Search or A*?
2. Which algorithm produces shorter paths around the obstacles?
3. How do map layout and obstacle placement affect the efficiency of each algorithm?

## Characters

| Character | Role in the project |
| --- | --- |
| <img src="assets/pacman.svg" width="56" alt="Pac-Man"> Pac-Man | Main character, wanders randomly |
| <img src="assets/blinky.svg" width="56" alt="Blinky"> Blinky | Enemy, hunts Pac-Man with Greedy Best-First Search |
| <img src="assets/pinky.svg" width="56" alt="Pinky"> Pinky | Enemy, hunts Pac-Man with A* Search |
| <img src="assets/inky.svg" width="56" alt="Inky"> Inky | Enemy (appears in the cast only) |
| <img src="assets/clyde.svg" width="56" alt="Clyde"> Clyde | Enemy (appears in the cast only) |

## Repository structure

```
pathfinder-ai-pacman/
├── index.html               Page structure only (no inline CSS or JavaScript)
├── css/
│   └── style.css            The vintage cartoon theme
├── js/
│   ├── config.js            The maze, colours and small helpers
│   ├── algorithms.js        Greedy Best-First Search and A* (shared priority queue)
│   ├── drawing.js           Cartoon drawing: Pac-Man, ghosts, maze, routes
│   ├── characters.js        Character cards, hero poster, team cards
│   ├── algorithms-view.js   Both searches side by side, step by step
│   ├── duel.js              Arena, duel mode (random Pac-Man, two hunters)
│   ├── play.js              Arena, play mode (you steer Pac-Man) and mode switch
│   ├── main.js              Start-up
│   └── pwa.js               Registers the service worker
├── manifest.webmanifest     App manifest (name, colours, icons)
├── sw.js                    Service worker for offline use
├── icons/                   App icons
├── assets/                  Illustrations used in this README
└── README.md
```

The scripts are plain classic scripts loaded in the order listed in `index.html`, so the site also works when `index.html` is opened directly from disk.

**Where to change things:** the algorithms are in `js/algorithms.js`, the maze in `js/config.js`, the look of the page in `css/style.css`, and the game rules of each mode in `js/duel.js` and `js/play.js`.

## Run locally

No build step or dependencies are needed.

```bash
git clone https://github.com/<your-username>/pathfinder-ai-pacman.git
cd pathfinder-ai-pacman
# open index.html in a browser, or serve it locally:
python -m http.server 8000
```

Then open `http://localhost:8000`. An internet connection is only needed to load the web fonts.

## Install as an app

Pathfinder is a Progressive Web App (PWA). Once it is served over HTTPS (GitHub Pages does this), it can be installed and used offline like a native app.

| Device | How to install |
| --- | --- |
| Android (Chrome) | Open the live demo, tap the menu, then **Install app** |
| iPhone and iPad (Safari) | Tap **Share**, then **Add to Home Screen** |
| Windows, macOS, Linux (Chrome or Edge) | Click the install icon in the address bar |

To get an Android package (`.apk` or `.aab`) or a Windows installer, paste the live demo link into [PWABuilder](https://www.pwabuilder.com) and download the package it generates.

## Technology

- HTML5 for the page (`index.html`)
- CSS3 for the cartoon theme (`css/style.css`)
- JavaScript (ES6) split into small files in `js/`: the search algorithms, the drawing code, the duel, play mode and the algorithms view
- HTML Canvas for the arena and the step-by-step visualisation
- A binary heap as the priority queue for both algorithms
- Web App Manifest and a service worker for installation and offline use

## Team

<p align="center">
  <img src="assets/team.svg" alt="Team members" width="90%">
</p>

| Name | University ID | Responsibility |
| --- | --- | --- |
| ALAA HIRZALLAH | 202410590 | Background of the problem, pathfinding in games, introduction |
| MOHAMED ELSAYEDAHMAD | 202410100 | Basis of comparison and conclusion |
| YOUSEF OBIDAT | 202410138 | A* Search: how it works, strengths and limitations |
| EMRAN MAHAFDAH | 202420288 | Greedy Best-First Search: how it works, strengths and limitations |

**Course:** Artificial Intelligence (508352), Section 4, 1st semester 2026/2027
**Department:** IoT Department, Faculty of Information Technology
**Supervisor:** Dr. Nada Aljarrah

## References

1. Wikipedia contributors. (n.d.). Pathfinding. In Wikipedia. https://en.wikipedia.org/wiki/Pathfinding
2. Patel, A. (2026). Implementation of A*. Red Blob Games. https://www.redblobgames.com/pathfinding/a-star/implementation.html
3. Pittman, J. (2015). The Pac-Man Dossier. https://phil.rodgers.ai/pacmandossier/
4. Wikipedia contributors. (2026). Artificial intelligence in video games. In Wikipedia. https://en.wikipedia.org/wiki/Artificial_intelligence_in_video_games
5. Hart, P. E., Nilsson, N. J., & Raphael, B. (1968). A formal basis for the heuristic determination of minimum cost paths. IEEE Transactions on Systems Science and Cybernetics, 4(2), 100-107.
6. Russell, S., & Norvig, P. (2020). Artificial Intelligence: A Modern Approach (4th ed.). Pearson.
7. Millington, I., & Funge, J. (2009). Artificial Intelligence for Games (2nd ed.). CRC Press.
8. Pearl, J. (1984). Heuristics: Intelligent Search Strategies for Computer Problem Solving. Addison-Wesley.

## License

This project was created for academic purposes as part of the Artificial Intelligence course.
