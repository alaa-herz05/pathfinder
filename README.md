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
  <img src="assets/cherry.svg" alt="Cherry" width="84">
</p>

## About the project

**Pathfinder** is an interactive, educational web project for the Artificial Intelligence course. It studies how the **main character** of a game can find its own way through a maze, using the Pac-Man maze as the test environment.

Instead of a human steering Pac-Man, the AI chooses the nearest pellet, plans a route that avoids the **enemies** (the ghosts) and replans after every step because the enemies keep moving. Two informed search algorithms compete to produce that route:

| System | Algorithm | Priority function |
| --- | --- | --- |
| 1 | Greedy Best-First Search | `f(n) = h(n)` |
| 2 | A* Search | `f(n) = g(n) + h(n)` |

The site lets you watch both algorithms think, step by step, and compare them on the same input.

## Live demo

Open the project online: `https://<your-username>.github.io/pathfinder-ai-pacman/`

To enable it, go to **Settings > Pages**, choose the `main` branch and the root folder, then save.

## Features

- **Pac-Man arena.** The main character is controlled only by the selected algorithm. Switch between Greedy and A* at any moment, choose the number of enemies and show or hide the explored tiles.
- **Algorithms view.** Both algorithms search the same maze side by side. Play the search, drag the step slider, or step forward and back to see the explored tiles, the frontier and the route form.
- **Interactive maze.** Move Pac-Man, move the cherry or draw walls, then hover over any tile to read its `h`, `g` and `f` values.
- **Live comparison charts.** Average nodes expanded, route length and planning time for each algorithm, computed on the same state for a fair comparison.
- **Vintage cartoon theme.** A 1930s cartoon look with ink outlines, aged paper, film grain and hand-drawn characters.

### Arena

<p align="center">
  <img src="assets/arena.svg" alt="The Pac-Man arena with the A* route to the target pellet" width="80%">
</p>

### Greedy versus A* on the same route

Pac-Man starts at the bottom left and the cherry is at the centre. Both algorithms received the same maze, start, goal and heuristic.

<p align="center">
  <img src="assets/compare.svg" alt="Greedy explores 32 tiles and finds a 25 move route, A* explores 35 tiles and finds a 15 move route" width="100%">
</p>

In this example Greedy expanded fewer tiles (32 against 35) but walked a route that is 10 moves longer (25 against 15). A* explored slightly more and returned the shortest route.

## How the algorithms work

**Greedy Best-First Search** always opens the tile that looks closest to the goal and ignores the distance already walked. It is fast but can be misled by walls.

**A\* Search** adds the real cost so far, `g(n)`, to the estimate `h(n)`. It balances progress against distance left and returns a shortest route when the heuristic never overestimates.

Both use the same heuristic, the Manhattan distance, on a four-direction grid:

```
h(n) = |x_n - x_goal| + |y_n - y_goal|
```

### Which one is better?

| Criterion | Greedy Best-First | A* |
| --- | --- | --- |
| Complete | Yes, on this finite maze, because explored tiles are never reopened | Yes, with positive step costs |
| Optimal | No, the route can be longer than the shortest | Yes, the Manhattan heuristic never overestimates |
| Speed to a first route | Usually faster, fewer nodes expanded | Usually slower, explores until the route is proven shortest |
| Time on this maze | O(V log V) with a priority queue | O(V log V) with a priority queue |
| General worst case | O(b^m) | Exponential in the solution depth |
| Memory | O(V) | O(V) |

`V` is the number of tiles, `b` the branching factor and `m` the maximum depth.

**Conclusion.** Greedy is the faster algorithm, both are complete, and only A* is optimal. For a Pac-Man main character the shortest route matters more than the small extra cost, so A* is the better overall choice.

## Fair comparison

Both systems run under identical conditions:

- the same map, start and destination
- the same movement rules (four directions, cost of one per move)
- the same Manhattan heuristic
- the same hardware and testing conditions

They are compared on **nodes expanded**, **route length** and **execution time**.

## Research questions

1. Which algorithm finds a valid path faster: Greedy Best-First Search or A*?
2. Which algorithm produces shorter paths around the obstacles?
3. How do map layout and obstacle placement affect the efficiency of each algorithm?

## Characters

| Character | Role in the project |
| --- | --- |
| <img src="assets/pacman.svg" width="56" alt="Pac-Man"> Pac-Man | Main character, controlled by the selected algorithm |
| <img src="assets/blinky.svg" width="56" alt="Blinky"> Blinky | Enemy |
| <img src="assets/pinky.svg" width="56" alt="Pinky"> Pinky | Enemy |
| <img src="assets/inky.svg" width="56" alt="Inky"> Inky | Enemy |
| <img src="assets/clyde.svg" width="56" alt="Clyde"> Clyde | Enemy |
| <img src="assets/cherry.svg" width="56" alt="Cherry"> Cherry | Goal in the algorithms view |

## Repository structure

```
pathfinder-ai-pacman/
├── index.html        The complete project: page, game, algorithms and visualisation
├── manifest.webmanifest   App manifest (name, colours, icons)
├── sw.js             Service worker for offline use
├── icons/            App icons
├── README.md
└── assets/           Illustrations used in this README
    ├── banner.svg
    ├── arena.svg
    ├── compare.svg
    ├── team.svg
    └── pacman.svg, blinky.svg, pinky.svg, inky.svg, clyde.svg, cherry.svg
```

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

- HTML5 and CSS3 for the layout and the cartoon theme
- JavaScript (ES6) for the game, the search algorithms and the animations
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
