<p align="center">
  <img src="assets/banner.svg" alt="Pathfinder: AI Pathfinder in Video Games" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Course-Artificial%20Intelligence%20(508352)-1C1411?style=for-the-badge" alt="Course">
  <img src="https://img.shields.io/badge/Greedy-Best--First-7C3AA8?style=for-the-badge" alt="Greedy Best-First Search">
  <img src="https://img.shields.io/badge/A*-Search-1F7A3C?style=for-the-badge" alt="A* Search">
</p>

<p align="center">
  <img src="assets/greedy-enemy.svg" alt="Greedy enemy" width="84">
  <img src="assets/astar-enemy.svg" alt="A* enemy" width="84">
  <img src="assets/pacman.svg" alt="Pac-Man" width="84">
</p>

## About the project

**Pathfinder** is an interactive, educational web project for the Artificial Intelligence course. It studies **how an enemy finds the main character in a maze**, using the Pac-Man maze as the test environment.

The enemy must find a route to Pac-Man around the walls, and because Pac-Man keeps moving, it plans a new route after every step. Two informed search algorithms are compared:

| Enemy | Algorithm | Colour | Priority function |
| --- | --- | --- | --- |
| Greedy enemy | Greedy Best-First Search | Purple | `f(n) = h(n)` |
| A* enemy | A* Search | Green | `f(n) = g(n) + h(n)` |

The project answers three questions: which algorithm is **faster**, which is **complete**, and which is **optimal**.

## Live demo

Open the project online: `https://<your-username>.github.io/pathfinder-ai-pacman/`

To enable it, go to **Settings > Pages**, choose the `main` branch and the root folder, then save.

## How the website is organised

1. **Introduction:** the problem, the maze as a graph, and how the problem is solved in four steps.
2. **The algorithms, an overview:** open list, visited nodes, `h(n)`, `g(n)`, and the loop both algorithms share.
3. **Greedy Best-First Search** (purple): its own section with an explanation and a step-by-step viewer.
4. **A\* Search** (green): its own section, laid out the same way.
5. **The arena:** two separate mazes, one per algorithm. Each has a **Run** button (Pac-Man wanders by himself) and a **Play** button (you steer Pac-Man).
6. **Comparison:** complete, optimal, faster and better, in one table plus measured numbers.
7. **Conclusion:** how the problem is solved and which algorithm is best for games.

## Features

- **Step by step, node by node.** Press **Next node** to visit one tile at a time. Every visited tile shows its visit order, the explanation panel says what the algorithm just did, and the open list is shown with its `h`, `g` and `f` values. **Play slowly** does the same automatically, one node per second.
- **Edit the maze.** Move the enemy, move Pac-Man or draw walls, and both viewers and the comparison update.
- **Slow chase from node to node.** The enemy glides from one node to the next. In **Run** Pac-Man wanders randomly. In **Play** you steer him with the arrow keys, W A S D, a swipe on the phone or the on-screen buttons.
- **Live cost counters.** For each enemy: nodes visited in the current plan, nodes visited in total, plans made, average nodes per plan, route cost and the shortest possible route. There are no rounds: the counters keep updating while the chase goes on.
- **Vintage cartoon theme** and an **installable app** that works offline.

<p align="center">
  <img src="assets/arena.svg" alt="The Greedy enemy and the A* enemy chase Pac-Man in separate mazes" width="100%">
</p>

In this example the enemy starts at the top right and Pac-Man waits at the bottom. The Greedy enemy visited 44 nodes and its route costs 33 moves. The A* enemy visited 63 nodes and its route costs the shortest possible, 21 moves.

<p align="center">
  <img src="assets/compare.svg" alt="Greedy visits 32 nodes and finds a 25 move route, A* visits 35 nodes and finds a 15 move route" width="100%">
</p>

## How the algorithms work

Both keep an **open list** of discovered tiles and always take the best one. A tile is **visited** when it is taken from the open list, and the number of visited nodes is the cost of a search.

- **Greedy Best-First Search** takes the tile with the lowest `h(n)`. It ignores how far the enemy has already walked, so it is fast but can be misled by walls.
- **A\* Search** takes the tile with the lowest `g(n) + h(n)`. It balances the cost so far against the guess, and returns a shortest route when the guess never overestimates.

Both use the Manhattan distance as the guess:

```
h(n) = |x_n - x_pacman| + |y_n - y_pacman|
```

## Which one is complete, optimal and faster?

| Criterion | Greedy | A* |
| --- | --- | --- |
| Complete | Yes | Yes |
| Optimal | No, the route can be longer | Yes, always the shortest |
| Nodes visited | Fewer | More |
| Route cost | Can be longer | Shortest |
| Catches Pac-Man | Slower | Faster |
| Memory | O(V) | O(V) plus g values |

`V` is the number of tiles.

### Measured results (2,000 hunts)

| Measure | Greedy | A* |
| --- | --- | --- |
| Steps to catch Pac-Man (average) | 25.3 | 21.7 |
| Plans longer than the shortest route | 26.3% | 0% |
| Nodes visited on the first, long plan | 25.9 | 33.3 |
| Nodes visited on a 60x60 map with 10% obstacles | 133 | 254 |

Both algorithms found a route in every case where one existed (5,000 random maps, 0 disagreements), so both are **complete**. Only A* always returned the shortest route, so only A* is **optimal**.

**Conclusion.** Greedy visits fewer nodes, both are complete, and only A* is optimal. For an enemy that must really reach a moving main character, the shortest route catches him sooner, so **A* is the better choice for this kind of game system**. Greedy is enough when many enemies must plan cheaply or an approximate chase is good enough.

## Research questions

1. Which algorithm finds a valid path faster: Greedy Best-First Search or A*?
2. Which algorithm produces shorter paths, and is each algorithm complete and optimal?
3. How do map size and obstacle placement affect the efficiency of each algorithm?

## Repository structure

```
pathfinder-ai-pacman/
├── index.html               Page structure only (no inline CSS or JavaScript)
├── css/
│   └── style.css            The vintage cartoon theme
├── js/
│   ├── config.js            The maze, colours and small helpers
│   ├── algorithms.js        Greedy Best-First Search and A* (shared priority queue)
│   ├── drawing.js           Cartoon drawing: Pac-Man, enemies, maze, routes
│   ├── lab.js               Shared maze, enemy and Pac-Man positions and the editing tools
│   ├── stepper.js           Step-by-step viewer, one per algorithm
│   ├── comparison.js        Live comparison bars
│   ├── arena.js             Arena: Run and Play modes, slow node-to-node chase, live counters
│   ├── main.js              Start-up
│   └── pwa.js               Registers the service worker
├── manifest.webmanifest     App manifest (name, colours, icons)
├── sw.js                    Service worker for offline use
├── icons/                   App icons
├── assets/                  Illustrations used in this README
├── LICENSE
└── README.md
```

The scripts are plain classic scripts loaded in the order listed in `index.html`, so the site also works when `index.html` is opened directly from disk.

**Where to change things:** the algorithms are in `js/algorithms.js`, the maze in `js/config.js`, the look of the page in `css/style.css`, the step-by-step explanations in `js/stepper.js`, and the chase rules and speed in `js/arena.js`.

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
- JavaScript (ES6) in small files in `js/`: the search algorithms, the drawing code, the step-by-step viewer and the arena
- HTML Canvas for the maze, a binary heap as the priority queue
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

Released under the MIT License. See [LICENSE](LICENSE).
