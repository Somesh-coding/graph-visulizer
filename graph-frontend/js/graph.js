let graphData = { vertices: [], adjacencyList: {}, directed: false };

async function loadGraph() {
    try {
        graphData = await apiCall('/api/graph');
        updateGraphTypeIndicator();
        renderGraph();
    } catch (error) {
        console.error('Failed to load graph:', error);
        updateGraphMessage(error.message, 'error');
    }
}

async function setGraphType(directed) {
    try {
        graphData = await apiCall('/api/graph/directed', {
            method: 'POST',
            body: JSON.stringify({ directed })
        });
        updateGraphTypeIndicator();
        renderGraph();
        updateGraphMessage(`Switched to ${directed ? 'directed' : 'undirected'} graph`, 'info');
    } catch (error) {
        console.error('Failed to set graph type:', error);
        updateGraphMessage(error.message, 'error');
    }
}

async function addVertex() {
    const vertexInput = document.getElementById('graph-vertex');
    const vertex = vertexInput.value.trim();
    
    if (vertex) {
        try {
            graphData = await apiCall('/api/graph/vertex', {
                method: 'POST',
                body: JSON.stringify({ vertex })
            });
            vertexInput.value = '';
            renderGraph();
            updateGraphMessage(`Vertex '${vertex}' added successfully`, 'success');
        } catch (error) {
            console.error('Failed to add vertex:', error);
            updateGraphMessage(error.message, 'error');
        }
    } else {
        updateGraphMessage('Please enter a vertex name', 'error');
    }
}

async function addEdge() {
    const vertex1 = document.getElementById('graph-edge1').value.trim();
    const vertex2 = document.getElementById('graph-edge2').value.trim();
    
    if (vertex1 && vertex2) {
        try {
            graphData = await apiCall('/api/graph/edge', {
                method: 'POST',
                body: JSON.stringify({ vertex1, vertex2 })
            });
            document.getElementById('graph-edge1').value = '';
            document.getElementById('graph-edge2').value = '';
            renderGraph();
            updateGraphMessage(`Edge ${vertex1} → ${vertex2} added successfully`, 'success');
        } catch (error) {
            console.error('Failed to add edge:', error);
            updateGraphMessage(error.message, 'error');
        }
    } else {
        updateGraphMessage('Please enter both vertices', 'error');
    }
}

async function clearGraph() {
    try {
        graphData = await apiCall('/api/graph/clear', {
            method: 'POST'
        });
        renderGraph();
        updateGraphMessage('Graph cleared successfully', 'info');
    } catch (error) {
        console.error('Failed to clear graph:', error);
        updateGraphMessage(error.message, 'error');
    }
}

function updateGraphTypeIndicator() {
    const indicator = document.getElementById('graph-type-indicator');
    if (graphData.directed) {
        indicator.textContent = 'Directed Graph';
        indicator.style.background = '#dc3545';
    } else {
        indicator.textContent = 'Undirected Graph';
        indicator.style.background = '#28a745';
    }
}

function updateGraphMessage(message, type) {
    const messageElement = document.getElementById('graph-message');
    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
    
    if (type === 'success' || type === 'info') {
        setTimeout(() => {
            messageElement.textContent = '';
            messageElement.className = 'message';
        }, 3000);
    }
}

function renderGraph() {
    const svg = document.getElementById('graph-svg');
    svg.innerHTML = '';
    
    const vertices = graphData.vertices || [];
    const adjacencyList = graphData.adjacencyList || {};
    const isDirected = graphData.directed || false;
    
    if (vertices.length === 0) {
        svg.innerHTML = '<text x="400" y="250" text-anchor="middle" fill="#666" font-size="16">Graph is empty. Add vertices to start.</text>';
        return;
    }
    
    // Add arrow marker definition for directed graphs
    if (isDirected) {
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
        marker.setAttribute('id', 'arrowhead');
        marker.setAttribute('markerWidth', '10');
        marker.setAttribute('markerHeight', '7');
        marker.setAttribute('refX', '9');
        marker.setAttribute('refY', '3.5');
        marker.setAttribute('orient', 'auto');
        
        const polygon = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        polygon.setAttribute('points', '0 0, 10 3.5, 0 7');
        polygon.setAttribute('class', 'marker-arrow');
        polygon.setAttribute('fill', '#666');
        
        marker.appendChild(polygon);
        defs.appendChild(marker);
        svg.appendChild(defs);
    }
    
    const centerX = 400;
    const centerY = 250;
    const radius = Math.min(200, 30000 / vertices.length);
    
    // Calculate vertex positions in a circle
    const vertexPositions = {};
    vertices.forEach((vertex, index) => {
        const angle = (2 * Math.PI * index) / vertices.length;
        const x = centerX + radius * Math.cos(angle);
        const y = centerY + radius * Math.sin(angle);
        vertexPositions[vertex] = { x, y };
    });
    
    // Draw edges
    if (isDirected) {
        // For directed graphs, draw all edges with arrows
        for (const [vertex, edges] of Object.entries(adjacencyList)) {
            const startPos = vertexPositions[vertex];
            if (!startPos) continue;
            
            for (const edge of edges) {
                const endPos = vertexPositions[edge];
                if (!endPos) continue;
                
                drawDirectedEdge(startPos, endPos);
            }
        }
    } else {
        // For undirected graphs, avoid duplicate edges
        const drawnEdges = new Set();
        for (const [vertex, edges] of Object.entries(adjacencyList)) {
            const startPos = vertexPositions[vertex];
            if (!startPos) continue;
            
            for (const edge of edges) {
                const endPos = vertexPositions[edge];
                if (!endPos) continue;
                
                const edgeKey = [vertex, edge].sort().join('-');
                if (!drawnEdges.has(edgeKey)) {
                    drawUndirectedEdge(startPos, endPos);
                    drawnEdges.add(edgeKey);
                }
            }
        }
    }
    
    // Draw vertices
    for (const [vertex, pos] of Object.entries(vertexPositions)) {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', 25);
        circle.setAttribute('class', 'graph-node');
        circle.setAttribute('fill', '#2196F3');
        circle.setAttribute('stroke', '#1976D2');
        circle.setAttribute('stroke-width', '2');
        
        // Add click interaction
        circle.addEventListener('click', function() {
            const edges = adjacencyList[vertex] || [];
            alert(`Vertex: ${vertex}\nEdges: ${edges.join(', ') || 'None'}`);
        });
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', pos.x);
        text.setAttribute('y', pos.y);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dy', '0.3em');
        text.setAttribute('class', 'graph-text');
        text.setAttribute('fill', 'white');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('font-size', '14px');
        text.textContent = vertex;
        
        group.appendChild(circle);
        group.appendChild(text);
        svg.appendChild(group);
    }
}

function drawUndirectedEdge(startPos, endPos) {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', startPos.x);
    line.setAttribute('y1', startPos.y);
    line.setAttribute('x2', endPos.x);
    line.setAttribute('y2', endPos.y);
    line.setAttribute('class', 'graph-edge');
    line.setAttribute('stroke', '#666');
    line.setAttribute('stroke-width', '2');
    
    document.getElementById('graph-svg').appendChild(line);
}

function drawDirectedEdge(startPos, endPos) {
    // Calculate the direction vector
    const dx = endPos.x - startPos.x;
    const dy = endPos.y - startPos.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    
    // Normalize
    const unitDx = dx / length;
    const unitDy = dy / length;
    
    // Calculate start point (from edge of circle)
    const startX = startPos.x + (unitDx * 25);
    const startY = startPos.y + (unitDy * 25);
    
    // Calculate end point (to edge of circle)
    const endX = endPos.x - (unitDx * 25);
    const endY = endPos.y - (unitDy * 25);
    
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', startX);
    line.setAttribute('y1', startY);
    line.setAttribute('x2', endX);
    line.setAttribute('y2', endY);
    line.setAttribute('class', 'graph-edge directed');
    line.setAttribute('stroke', '#666');
    line.setAttribute('stroke-width', '2');
    line.setAttribute('marker-end', 'url(#arrowhead)');
    
    document.getElementById('graph-svg').appendChild(line);
}

// Initialize graph type on load
document.addEventListener('DOMContentLoaded', function() {
    // Set initial graph type
    const undirectedRadio = document.querySelector('input[value="undirected"]');
    if (undirectedRadio) {
        undirectedRadio.checked = true;
    }
});