# Coordinate System Demonstration

This small HTML canvas demonstration compares a centered Cartesian coordinate system with the screen coordinate system used by a browser window.

## Run

Open [CoordinateSystem.html](CoordinateSystem.html) in a browser. No build tools or dependencies are required.

## What It Shows

- The centered coordinate system starts at `x: -1 to 1` and `y: -1 to 1`.
- The red horizontal axis represents `X`; the blue vertical axis represents `Y`.
- After 10 seconds, the coordinate range animates to `-100 to 100` on both axes.
- The green dashed overlay shows screen coordinates: `(0, 0)` is at the top-left and `(600, 600)` is at the lower-right.
- The centered system uses a mathematical Y direction, where positive Y points upward. Screen coordinates use positive Y downward.

## Controls

- **Zoom Out** doubles the current coordinate range.
- **Reset** returns the range to `-1 to 1`.
- Scrolling down over the canvas zooms out.