# G0983: Horology Thermopile

A self-contained, pocketwatch-inspired arcade game built with vanilla HTML, CSS, and JavaScript. Choose a chamber, gather its required glowing embers, and steer clear of the coldwork gears. Three collisions or an empty timer ends the expedition.

## Run locally

1. Open this folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.

You can also serve the folder with any static HTTP server. The game has no build step, package installation, or runtime dependency.

## Controls

- **Move:** arrow keys or W/A/S/D.
- **Navigate the chamber:** avoid the solid brass gearwork and blue-steel pursuers; the inner frame marks the movement boundary.
- **Pause or resume:** Escape or P, or use the Pause button.
- **Restart:** R, or use the on-screen button after a round.
- **Touch:** hold the directional buttons below the game.

## Main menu

- **Play Game** starts the Brassworks expedition by default, or your last selected chamber.
- **Level Selection** opens the Conservatory, Brassworks, and Deep Freeze chambers.
- **How to Play** opens the field manual.
- **Settings** toggles reduced motion and high-contrast visuals.
- Credits are displayed on the main menu.

## Project files

- `index.html` — accessible game shell, canvas, and interface.
- `style.css` — responsive layout and dark brass-and-ember visual theme.
- `game.js` — rendering loop, keyboard and touch input, collisions, and game states.
- `assets/thermopile-mark.svg` — original instrument emblem and browser icon.
