let treeData = null;

// Initialize tree when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadTree();
});

async function loadTree() {
    try {
        const response = await apiCall('http://localhost:8080/api/tree');
        treeData = response;
        renderTree();
    } catch (error) {
        console.error('Failed to load tree:', error);
        updateTreeMessage('Failed to load tree', 'error');
    }
}

async function addRootNode() {
    const rootInput = document.getElementById('tree-root');
    const rootValue = rootInput.value.trim();
    
    if (!rootValue) {
        updateTreeMessage('Please enter a root node value', 'error');
        return;
    }
    
    try {
        const response = await apiCall('http://localhost:8080/api/tree/root', {
            method: 'POST',
            body: JSON.stringify({ value: rootValue })
        });
        
        if (response.error) {
            updateTreeMessage(response.error, 'error');
        } else {
            treeData = response.tree;
            rootInput.value = '';
            renderTree();
            updateTreeMessage(response.success, 'success');
        }
    } catch (error) {
        console.error('Failed to add root:', error);
        updateTreeMessage('Failed to add root node', 'error');
    }
}

async function addTreeNode() {
    const parentInput = document.getElementById('tree-parent');
    const childInput = document.getElementById('tree-child');
    const parentValue = parentInput.value.trim();
    const childValue = childInput.value.trim();
    
    if (!parentValue || !childValue) {
        updateTreeMessage('Please enter both parent and child values', 'error');
        return;
    }
    
    try {
        const response = await apiCall('http://localhost:8080/api/tree/node', {
            method: 'POST',
            body: JSON.stringify({ parent: parentValue, child: childValue })
        });
        
        if (response.error) {
            updateTreeMessage(response.error, 'error');
        } else {
            treeData = response.tree;
            parentInput.value = '';
            childInput.value = '';
            renderTree();
            updateTreeMessage(response.success, 'success');
        }
    } catch (error) {
        console.error('Failed to add tree node:', error);
        updateTreeMessage('Failed to add node', 'error');
    }
}

async function removeTreeNode() {
    const removeInput = document.getElementById('tree-remove');
    const value = removeInput.value.trim();
    
    if (!value) {
        updateTreeMessage('Please enter a node value to remove', 'error');
        return;
    }
    
    try {
        const response = await apiCall(`http://localhost:8080/api/tree/node/${encodeURIComponent(value)}`, {
            method: 'DELETE'
        });
        
        if (response.error) {
            updateTreeMessage(response.error, 'error');
        } else {
            treeData = response.tree;
            removeInput.value = '';
            renderTree();
            updateTreeMessage(response.success, 'success');
        }
    } catch (error) {
        console.error('Failed to remove tree node:', error);
        updateTreeMessage('Failed to remove node', 'error');
    }
}

async function clearTree() {
    try {
        const response = await apiCall('http://localhost:8080/api/tree/clear', {
            method: 'POST'
        });
        
        treeData = response.tree;
        renderTree();
        updateTreeMessage(response.success, 'info');
    } catch (error) {
        console.error('Failed to clear tree:', error);
        updateTreeMessage('Failed to clear tree', 'error');
    }
}

function updateTreeMessage(message, type) {
    const messageElement = document.getElementById('tree-message');
    messageElement.textContent = message;
    messageElement.className = `message ${type}`;
    
    // Auto-hide success messages after 4 seconds
    if (type === 'success') {
        setTimeout(() => {
            if (messageElement.textContent === message) {
                messageElement.textContent = '';
                messageElement.className = 'message';
            }
        }, 4000);
    }
}

function renderTree() {
    const container = document.getElementById('tree-container');
    container.innerHTML = '';
    
    if (!treeData) {
        container.innerHTML = `
            <div class="empty-tree">
                <h3>🌳 Tree is Empty</h3>
                <p>Add a root node to start building your tree</p>
            </div>
        `;
        return;
    }
    
    const treeContainer = document.createElement('div');
    treeContainer.className = 'tree-container';
    
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.setAttribute('viewBox', '0 0 800 500');
    svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    
    // Calculate tree layout using a more compact algorithm
    const nodePositions = {};
    
    // First pass: calculate the number of leaves for each node
    function calculateSubtreeSize(node) {
        if (!node) return 0;
        
        if (!node.children || node.children.length === 0) {
            return 1; // Leaf node
        }
        
        let totalLeaves = 0;
        node.children.forEach(child => {
            totalLeaves += calculateSubtreeSize(child);
        });
        
        return totalLeaves;
    }
    
    calculateSubtreeSize(treeData);
    
    // Second pass: assign positions using a recursive layout
    function assignPositions(node, depth = 0, position = 0, parentX = null, parentY = null) {
        if (!node) return position;
        
        const nodeSpacing = 80; // Reduced horizontal spacing between nodes
        const levelHeight = 80; // Reduced vertical spacing between levels
        
        let x, y;
        
        if (depth === 0) {
            // Root node - center at top
            x = 400;
            y = 60;
        } else {
            // Calculate x position based on the number of siblings and position
            const siblingsCount = node.children ? node.children.length : 0;
            const levelWidth = Math.max(600, siblingsCount * nodeSpacing);
            x = 100 + (position * nodeSpacing);
            y = 60 + (depth * levelHeight);
        }
        
        nodePositions[node.value] = { 
            x, 
            y, 
            depth,
            isRoot: depth === 0
        };
        
        let currentPosition = position;
        if (node.children && node.children.length > 0) {
            // Calculate positions for children with closer spacing
            const childSpacing = Math.max(40, (600 - (node.children.length * nodeSpacing)) / (node.children.length + 1));
            
            node.children.forEach((child, index) => {
                const childX = x - ((node.children.length - 1) * childSpacing / 2) + (index * childSpacing);
                currentPosition = assignPositions(child, depth + 1, currentPosition, x, y);
                currentPosition++;
            });
        }
        
        return currentPosition;
    }
    
    assignPositions(treeData);
    
    // Adjust positions to be more compact and centered
    function adjustPositionsForCompactLayout() {
        const nodesByLevel = {};
        
        // Group nodes by level
        Object.values(nodePositions).forEach(pos => {
            if (!nodesByLevel[pos.depth]) {
                nodesByLevel[pos.depth] = [];
            }
            nodesByLevel[pos.depth].push(pos);
        });
        
        // Center nodes at each level
        Object.keys(nodesByLevel).forEach(level => {
            const nodes = nodesByLevel[level];
            const minX = Math.min(...nodes.map(n => n.x));
            const maxX = Math.max(...nodes.map(n => n.x));
            const centerX = (minX + maxX) / 2;
            const targetCenter = 400; // Center of SVG
            
            const offset = targetCenter - centerX;
            
            nodes.forEach(node => {
                node.x += offset;
            });
        });
    }
    
    adjustPositionsForCompactLayout();
    
    // Draw edges first (behind nodes)
    function drawEdges(node) {
        if (!node || !node.children) return;
        
        const startPos = nodePositions[node.value];
        if (!startPos) return;
        
        node.children.forEach(child => {
            const endPos = nodePositions[child.value];
            if (startPos && endPos) {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', startPos.x);
                line.setAttribute('y1', startPos.y);
                line.setAttribute('x2', endPos.x);
                line.setAttribute('y2', endPos.y);
                line.setAttribute('class', 'tree-edge');
                line.setAttribute('stroke', '#6c757d');
                line.setAttribute('stroke-width', '2');
                svg.appendChild(line);
            }
            drawEdges(child);
        });
    }
    
    drawEdges(treeData);
    
    // Draw nodes
    function drawNodes(node) {
        if (!node) return;
        
        const pos = nodePositions[node.value];
        if (!pos) return;
        
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', pos.x);
        circle.setAttribute('cy', pos.y);
        circle.setAttribute('r', 20); // Slightly smaller radius for compact layout
        circle.setAttribute('class', `tree-node ${pos.isRoot ? 'root' : ''}`);
        circle.setAttribute('fill', pos.isRoot ? '#007bff' : '#28a745');
        circle.setAttribute('stroke', pos.isRoot ? '#0056b3' : '#1e7e34');
        circle.setAttribute('stroke-width', '2');
        
        // Add hover effects
        circle.addEventListener('mouseenter', function() {
            this.setAttribute('r', '22');
        });
        
        circle.addEventListener('mouseleave', function() {
            this.setAttribute('r', '20');
        });
        
        // Add click to show node value
        circle.addEventListener('click', function() {
            alert(`Node: ${node.value}\nLevel: ${pos.depth}\nChildren: ${node.children ? node.children.length : 0}`);
        });
        
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', pos.x);
        text.setAttribute('y', pos.y);
        text.setAttribute('class', 'tree-text');
        text.setAttribute('fill', 'white');
        text.setAttribute('font-weight', 'bold');
        text.setAttribute('font-size', '11px'); // Smaller font for compact layout
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dominant-baseline', 'central');
        text.textContent = node.value;
        
        group.appendChild(circle);
        group.appendChild(text);
        svg.appendChild(group);
        
        if (node.children) {
            node.children.forEach(drawNodes);
        }
    }
    
    drawNodes(treeData);
    treeContainer.appendChild(svg);
    container.appendChild(treeContainer);
}

// Make sure the tree is loaded when the tab is activated
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            if (target === 'tree') {
                setTimeout(loadTree, 100);
            }
        });
    });
});