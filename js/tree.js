/* =========================================================
   Draggable Interactive Family Tree with Zoom & Pan (Mobile Ready)
   ========================================================= */

(function () {
  'use strict';

  const NODE_WIDTH = 140;
  const H_GAP = 80; 

  let membersData = [];
  let connectionsData = [];
  let nodeElements = {};
  let defaultPositions = {};

  // Viewport State
  let currentScale = 1;
  let panX = 0;
  let panY = 0;
  const scaleStep = 0.1;
  const minScale = 0.3; // Allow zooming out further on mobile
  const maxScale = 2.0;

  // Dragging & Panning State
  let draggedNode = null;
  let isPanning = false;
  let startMouseX = 0, startMouseY = 0;
  let startNodeX = 0, startNodeY = 0;
  let panStartX = 0, panStartY = 0;

  function init() {
    if (!window.MAWELA_DATA) return;
    membersData = window.MAWELA_DATA.members;
    connectionsData = window.MAWELA_DATA.connections;

    buildLayout();
    renderNodes();
    drawLines();
    setupEvents();
    
    // Center the tree initially on mobile so the user doesn't see empty space
    if (window.innerWidth < 768) {
      panX = -600; // Shift it left to center the main branch
      panY = -50;
    }
    
    updateCanvasTransform();
    updateZoomDisplay();
  }

  function buildLayout() {
    const centerX = 1000; 
    const yPositions = { 1: 80, 2: 400, 3: 720, 4: 1040 };

    const generations = {};
    membersData.forEach(member => {
      if (!generations[member.generation]) generations[member.generation] = [];
      generations[member.generation].push(member);
    });

    for (const gen in generations) {
      const members = generations[gen];
      const totalWidth = (members.length * NODE_WIDTH) + ((members.length - 1) * H_GAP);
      let startX = centerX - (totalWidth / 2);

      members.forEach(member => {
        defaultPositions[member.id] = {
          x: startX,
          y: yPositions[member.generation] || 80
        };
        startX += NODE_WIDTH + H_GAP;
      });
    }
  }

  function renderNodes() {
    const wrapper = document.getElementById('tree-canvas-wrapper');
    document.querySelectorAll('.draggable-node').forEach(el => el.remove());
    nodeElements = {};

    membersData.forEach(member => {
      if (!defaultPositions[member.id]) return;

      const pos = defaultPositions[member.id];
      const node = document.createElement('div');
      node.className = 'draggable-node';
      node.id = `node-${member.id}`;
      node.style.left = `${pos.x}px`;
      node.style.top = `${pos.y}px`;
      node.setAttribute('data-id', member.id);

      let avatarHTML = member.photo 
        ? `<img src="${member.photo}" class="node-photo" alt="${member.fullName}" onerror="this.style.display='none'; this.parentElement.innerText='${member.fullName.charAt(0)}'">`
        : `<div class="node-photo">${member.fullName.charAt(0)}</div>`;

      node.innerHTML = `
        ${avatarHTML}
        <div class="node-name">${member.fullName}</div>
        <div class="node-status">${member.status || member.branch}</div>
        <button class="more-info-btn" data-id="${member.id}">More Info</button>
      `;

      node.querySelector('.more-info-btn').addEventListener('click', (e) => {
        e.stopPropagation(); 
        openModal(member.id);
      });

      wrapper.appendChild(node);
      nodeElements[member.id] = node;
    });
  }

  function drawLines() {
    const svg = document.getElementById('tree-lines');
    svg.innerHTML = ''; 

    connectionsData.forEach(conn => {
      const fromNode = nodeElements[conn.from];
      const toNode = nodeElements[conn.to];

      if (fromNode && toNode) {
        const fromX = parseFloat(fromNode.style.left) + (NODE_WIDTH / 2);
        const fromY = parseFloat(fromNode.style.top) + 90; 
        const toX = parseFloat(toNode.style.left) + (NODE_WIDTH / 2);
        const toY = parseFloat(toNode.style.top) + 10; 

        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        const midY = fromY + ((toY - fromY) / 2);
        const d = `M ${fromX} ${fromY} C ${fromX} ${midY}, ${toX} ${midY}, ${toX} ${toY}`;
        
        path.setAttribute('d', d);
        path.setAttribute('class', 'tree-line');
        
        const circle1 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle1.setAttribute('cx', fromX);
        circle1.setAttribute('cy', fromY);
        circle1.setAttribute('r', '4');
        circle1.setAttribute('fill', '#C55A2E');
        
        const circle2 = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle2.setAttribute('cx', toX);
        circle2.setAttribute('cy', toY);
        circle2.setAttribute('r', '4');
        circle2.setAttribute('fill', '#C55A2E');

        svg.appendChild(path);
        svg.appendChild(circle1);
        svg.appendChild(circle2);
      }
    });
  }

  function updateCanvasTransform() {
    const wrapper = document.getElementById('tree-canvas-wrapper');
    wrapper.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${currentScale})`;
  }

  function updateZoomDisplay() {
    const display = document.getElementById('zoom-level-display');
    if (display) display.textContent = `${Math.round(currentScale * 100)}%`;
  }

  function applyZoom(delta, originX, originY) {
    const newScale = Math.min(Math.max(minScale, currentScale + delta), maxScale);
    if (newScale === currentScale) return;

    const workspace = document.getElementById('family-tree-root');
    const rect = workspace.getBoundingClientRect();

    // If no origin is provided (e.g., from a button click), zoom to center of screen
    const mouseX = originX ? originX - rect.left : rect.width / 2;
    const mouseY = originY ? originY - rect.top : rect.height / 2;

    panX = mouseX - (mouseX - panX) * (newScale / currentScale);
    panY = mouseY - (mouseY - panY) * (newScale / currentScale);

    currentScale = newScale;
    updateCanvasTransform();
    updateZoomDisplay();
  }

  function setupEvents() {
    const workspace = document.getElementById('family-tree-root');

    // --- ZOOM: Mouse Wheel ---
    workspace.addEventListener('wheel', (e) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -scaleStep : scaleStep;
      applyZoom(delta, e.clientX, e.clientY);
    }, { passive: false });

    // --- ZOOM & PAN: Touch ---
    let lastTouchDistance = 0;
    let lastTouchX = 0, lastTouchY = 0;
    let isPinching = false;

    workspace.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        isPinching = true;
        isPanning = false; // Disable single-finger panning while pinching
        lastTouchDistance = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      } else if (e.touches.length === 1 && !e.target.closest('.draggable-node')) {
        isPanning = true;
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    }, { passive: true });

    workspace.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && isPinching) {
        e.preventDefault(); // Stop page from scrolling while pinching
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const delta = dist > lastTouchDistance ? scaleStep : -scaleStep;
        
        // Zoom towards the center of the pinch
        const centerX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const centerY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        applyZoom(delta, centerX, centerY);
        
        lastTouchDistance = dist;
      } else if (e.touches.length === 1 && isPanning) {
        e.preventDefault(); // Stop page scroll
        const dx = e.touches[0].clientX - lastTouchX;
        const dy = e.touches[0].clientY - lastTouchY;
        
        panX += dx;
        panY += dy;
        updateCanvasTransform();
        
        lastTouchX = e.touches[0].clientX;
        lastTouchY = e.touches[0].clientY;
      }
    }, { passive: false });

    workspace.addEventListener('touchend', (e) => {
      if (e.touches.length < 2) isPinching = false;
      if (e.touches.length === 0) isPanning = false;
    });

    // --- BUTTONS ---
    document.getElementById('zoom-in-btn').addEventListener('click', () => applyZoom(scaleStep));
    document.getElementById('zoom-out-btn').addEventListener('click', () => applyZoom(-scaleStep));
    
    document.getElementById('reset-tree-btn').addEventListener('click', () => {
      currentScale = 1;
      panX = window.innerWidth < 768 ? -600 : 0;
      panY = window.innerWidth < 768 ? -50 : 0;
      updateCanvasTransform();
      updateZoomDisplay();

      Object.keys(defaultPositions).forEach(id => {
        const el = nodeElements[id];
        if (el) {
          el.style.left = `${defaultPositions[id].x}px`;
          el.style.top = `${defaultPositions[id].y}px`;
        }
      });
      drawLines(); 
    });

    // --- MOUSE PANNING (Desktop) ---
    workspace.addEventListener('mousedown', (e) => {
      if (e.target.closest('.draggable-node')) return;
      isPanning = true;
      panStartX = e.clientX - panX;
      panStartY = e.clientY - panY;
    });

    document.addEventListener('mousemove', (e) => {
      if (isPanning) {
        panX = e.clientX - panStartX;
        panY = e.clientY - panStartY;
        updateCanvasTransform();
      }
    });

    document.addEventListener('mouseup', () => isPanning = false);

    // --- NODE DRAGGING ---
    document.querySelectorAll('.draggable-node').forEach(node => {
      node.addEventListener('mousedown', dragStartNode);
      node.addEventListener('touchstart', dragStartNode, { passive: false });
    });

    document.addEventListener('mousemove', dragNode);
    document.addEventListener('touchmove', dragNode, { passive: false });
    document.addEventListener('mouseup', dragEnd);
    document.addEventListener('touchend', dragEnd);
  }

  function getClientCoords(e) { return e.touches ? e.touches[0] : e; }

  function dragStartNode(e) {
    if (e.target.closest('.more-info-btn')) return; 
    e.stopPropagation(); 

    draggedNode = e.currentTarget;
    draggedNode.classList.add('is-dragging');
    document.body.style.userSelect = 'none';

    const clientCoords = getClientCoords(e);
    startMouseX = clientCoords.clientX;
    startMouseY = clientCoords.clientY;
    startNodeX = parseFloat(draggedNode.style.left);
    startNodeY = parseFloat(draggedNode.style.top);
    draggedNode.style.zIndex = 999;
  }

  function dragNode(e) {
    if (!draggedNode) return;
    if (e.cancelable) e.preventDefault(); 

    const clientCoords = getClientCoords(e);
    const deltaX = (clientCoords.clientX - startMouseX) / currentScale;
    const deltaY = (clientCoords.clientY - startMouseY) / currentScale;

    draggedNode.style.left = `${startNodeX + deltaX}px`;
    draggedNode.style.top = `${startNodeY + deltaY}px`;

    drawLines();
  }

  function dragEnd() {
    if (draggedNode) {
      draggedNode.classList.remove('is-dragging');
      draggedNode.style.zIndex = 10;
      draggedNode = null;
    }
    document.body.style.userSelect = '';
  }

  function openModal(memberId) {
    const member = membersData.find(m => m.id === memberId);
    if (!member) return;

    const modal = document.getElementById('profile-modal');
    document.getElementById('modal-name').textContent = member.fullName;
    document.getElementById('modal-branch').textContent = member.branch;
    document.getElementById('modal-status').textContent = member.status || 'N/A';
    document.getElementById('modal-location').textContent = member.location || 'N/A';
    document.getElementById('modal-bio').textContent = member.bio || 'No biography available yet.';

    const avatarContainer = document.getElementById('modal-avatar-container');
    if (member.photo) {
      avatarContainer.innerHTML = `<img src="${member.photo}" class="modal-avatar" onerror="this.style.display='none'; this.parentElement.innerText='${member.fullName.charAt(0)}'">`;
    } else {
      avatarContainer.innerHTML = `<div class="modal-avatar">${member.fullName.charAt(0)}</div>`;
    }

    modal.classList.add('active');
  }

  document.addEventListener('DOMContentLoaded', () => {
    init();

    const modal = document.getElementById('profile-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    
    if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
  });

})();