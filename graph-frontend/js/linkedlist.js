let linkedListData = [];

async function loadLinkedList() {
    linkedListData = await apiCall('http://localhost:8080/api/linkedlist');
    renderLinkedList();
}

async function addLinkedListNode() {
    const value = document.getElementById('ll-value').value.trim();
    
    if (value) {
        linkedListData = await apiCall('http://localhost:8080/api/linkedlist/node', {
            method: 'POST',
            body: JSON.stringify({ value })
        });
        document.getElementById('ll-value').value = '';
        renderLinkedList();
    }
}

async function addLinkedListNodeAtPosition() {
    const value = document.getElementById('ll-value').value.trim();
    const position = parseInt(document.getElementById('ll-position').value);
    
    if (value && !isNaN(position)) {
        linkedListData = await apiCall(`http://localhost:8080/api/linkedlist/node/${position}`, {
            method: 'POST',
            body: JSON.stringify({ value })
        });
        document.getElementById('ll-value').value = '';
        document.getElementById('ll-position').value = '';
        renderLinkedList();
    }
}

async function removeLinkedListNode() {
    const value = document.getElementById('ll-remove').value.trim();
    
    if (value) {
        linkedListData = await apiCall(`http://localhost:8080/api/linkedlist/node/${value}`, {
            method: 'DELETE'
        });
        document.getElementById('ll-remove').value = '';
        renderLinkedList();
    }
}

async function clearLinkedList() {
    // Remove all nodes
    for (const node of [...linkedListData]) {
        await apiCall(`http://localhost:8080/api/linkedlist/node/${node.value}`, {
            method: 'DELETE'
        });
    }
    loadLinkedList();
}

function renderLinkedList() {
    const container = document.getElementById('linked-list-container');
    container.innerHTML = '';
    
    if (linkedListData.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #666;">Linked List is empty</p>';
        return;
    }
    
    const listContainer = document.createElement('div');
    listContainer.className = 'linked-list';
    
    linkedListData.forEach((node, index) => {
        // Create node element
        const nodeElement = document.createElement('div');
        nodeElement.className = 'list-node node-added';
        nodeElement.textContent = node.value;
        nodeElement.style.animationDelay = `${index * 0.1}s`;
        listContainer.appendChild(nodeElement);
        
        // Add arrow if not the last node
        if (index < linkedListData.length - 1) {
            const arrowElement = document.createElement('div');
            arrowElement.className = 'list-arrow';
            arrowElement.textContent = '→';
            listContainer.appendChild(arrowElement);
        }
    });
    
    // Add NULL indicator after the last node
    const nullElement = document.createElement('div');
    nullElement.className = 'list-null';
    nullElement.textContent = 'NULL';
    listContainer.appendChild(nullElement);
    
    container.appendChild(listContainer);
}