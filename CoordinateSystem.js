const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const zoomOutButton = document.getElementById("zoomOut");
const resetZoomButton = document.getElementById("resetZoom");
const coordinateRange = document.getElementById("coordinateRange");

const initialRange = 1;
const finalRange = 100;
const animationDelay = 10000;
const animationDuration = 4000;
let coordinateRangeSize = initialRange;
let animationFrameId = null;

const points = [
    { x: 0.4, y: 0.4, color: "green" },
    { x: -0.6, y: 0.3, color: "purple" },
    { x: -0.4, y: -0.4, color: "orange" },
    { x: 0.6, y: -0.5, color: "brown" }
];

function drawCoordinateSystem() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const pixelsPerUnit = canvas.width / (coordinateRangeSize * 2);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawGrid(centerX, centerY, pixelsPerUnit);
    drawAxes(centerX, centerY);
    drawRangeLabels(centerX, centerY);
    drawScreenCoordinates();

    points.forEach((point) => {
        drawPoint(point.x, point.y, point.color, centerX, centerY, pixelsPerUnit);
    });

    coordinateRange.textContent = `x: -${coordinateRangeSize} to ${coordinateRangeSize} | y: -${coordinateRangeSize} to ${coordinateRangeSize}`;
}

function drawGrid(centerX, centerY, pixelsPerUnit) {
    ctx.strokeStyle = "#dddddd";
    ctx.lineWidth = 1;

    for (let coordinate = -coordinateRangeSize; coordinate <= coordinateRangeSize; coordinate += 0.25) {
        const x = centerX + coordinate * pixelsPerUnit;
        const y = centerY - coordinate * pixelsPerUnit;

        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function drawAxes(centerX, centerY) {
    ctx.lineWidth = 3;

    ctx.strokeStyle = "red";
    ctx.beginPath();
    ctx.moveTo(0, centerY);
    ctx.lineTo(canvas.width, centerY);
    ctx.stroke();

    ctx.strokeStyle = "blue";
    ctx.beginPath();
    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, canvas.height);
    ctx.stroke();

    ctx.fillStyle = "red";
    ctx.font = "20px Arial";
    ctx.fillText("X", canvas.width - 25, centerY - 10);

    ctx.fillStyle = "blue";
    ctx.fillText("Y", centerX + 10, 25);

    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText("(0, 0)", centerX + 10, centerY - 10);
}

function drawRangeLabels(centerX, centerY) {
    ctx.font = "14px Arial";
    ctx.fillStyle = "#333333";
    ctx.fillText(`min x: -${coordinateRangeSize}`, 8, centerY - 8);
    ctx.fillText(`max x: ${coordinateRangeSize}`, canvas.width - 100, centerY - 8);
    ctx.fillText(`max y: ${coordinateRangeSize}`, centerX + 8, 18);
    ctx.fillText(`min y: -${coordinateRangeSize}`, centerX + 8, canvas.height - 8);
}

function drawScreenCoordinates() {
    const screenColor = "#008f5a";

    ctx.save();
    ctx.strokeStyle = screenColor;
    ctx.fillStyle = screenColor;
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 5]);
    ctx.strokeRect(4, 4, canvas.width - 8, canvas.height - 8);
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(12, 18, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "14px Arial";
    ctx.fillText("Screen (0, 0)", 20, 18);

    ctx.beginPath();
    ctx.arc(canvas.width - 12, canvas.height - 18, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.textAlign = "right";
    ctx.fillText(`Screen (${canvas.width}, ${canvas.height})`, canvas.width - 20, canvas.height - 20);
    ctx.restore();
}

function drawPoint(x, y, color, centerX, centerY, pixelsPerUnit) {
    const canvasX = centerX + x * pixelsPerUnit;
    const canvasY = centerY - y * pixelsPerUnit;

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(canvasX, canvasY, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillText(`(${x}, ${y})`, canvasX + 8, canvasY - 8);
}

zoomOutButton.addEventListener("click", () => {
    cancelRangeAnimation();
    coordinateRangeSize *= 2;
    drawCoordinateSystem();
});

resetZoomButton.addEventListener("click", () => {
    cancelRangeAnimation();
    coordinateRangeSize = initialRange;
    drawCoordinateSystem();
});

canvas.addEventListener("wheel", (event) => {
    if (event.deltaY > 0) {
        event.preventDefault();
        cancelRangeAnimation();
        coordinateRangeSize *= 2;
        drawCoordinateSystem();
    }
}, { passive: false });

function cancelRangeAnimation() {
    if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
    }
}

function animateToFinalRange() {
    const animationStart = performance.now();

    function updateRange(currentTime) {
        const progress = Math.min((currentTime - animationStart) / animationDuration, 1);
        coordinateRangeSize = initialRange + (finalRange - initialRange) * progress;
        drawCoordinateSystem();

        if (progress < 1) {
            animationFrameId = requestAnimationFrame(updateRange);
        } else {
            animationFrameId = null;
        }
    }

    animationFrameId = requestAnimationFrame(updateRange);
}

drawCoordinateSystem();
setTimeout(animateToFinalRange, animationDelay);