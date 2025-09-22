const canvas = document.getElementById("neuralCanvas");
const ctx = canvas.getContext("2d");

// Resize canvas to fit screen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Neuron settings
const nodes = [];
const numNodes = 30; // number of neurons
const nodeRadius = 3; // neuron size
const nodeColor = "#FFFFFF"; // neuron color (change here)
const lineColor = "rgba(255, 255, 255, 0.3)"; // connection color

// Create nodes
for (let i = 0; i < numNodes; i++) {
  nodes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    dx: (Math.random() - 0.5) * 1.5,
    dy: (Math.random() - 0.5) * 1.5
  });
}

// Draw function
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw connections
  for (let i = 0; i < numNodes; i++) {
    for (let j = i + 1; j < numNodes; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < 200) {
        ctx.beginPath();
        ctx.strokeStyle = lineColor;
        ctx.lineWidth = 1;
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
        ctx.stroke();
      }
    }
  }

  // Draw nodes
  for (let i = 0; i < numNodes; i++) {
    ctx.beginPath();
    ctx.arc(nodes[i].x, nodes[i].y, nodeRadius, 0, Math.PI * 2);
    ctx.fillStyle = nodeColor;
    ctx.fill();

    // Move nodes
    nodes[i].x += nodes[i].dx;
    nodes[i].y += nodes[i].dy;

    // Bounce from walls
    if (nodes[i].x < 0 || nodes[i].x > canvas.width) nodes[i].dx *= -1;
    if (nodes[i].y < 0 || nodes[i].y > canvas.height) nodes[i].dy *= -1;
  }

  requestAnimationFrame(draw);
}

draw();
