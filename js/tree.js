/* =========================================================
   Lineage Tree Renderer
   Draws the SVG lineage visualization from data.js
   ========================================================= */

(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs = {}) {
    const node = document.createElementNS(SVG_NS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  }

  function renderLineage() {
    const svg = document.getElementById('lineage-tree');
    if (!svg || !window.MAWELA_DATA) return;

    const data = window.MAWELA_DATA.lineage;
    svg.innerHTML = '';

    // Background rings
    data.rings.forEach((r) => {
      svg.appendChild(
        el('circle', {
          cx: 300,
          cy: 160,
          r,
          class: 'ring',
        })
      );
    });

    // Connector path
    svg.appendChild(
      el('path', {
        d: data.path,
        class: 'connector',
      })
    );

    // Nodes
    data.nodes.forEach((n) => {
      const group = el('g', {
        class: 'tree-node' + (n.isAncestor ? ' common-ancestor-pulse' : ''),
        transform: `translate(${n.x}, ${n.y})`,
        tabindex: 0,
        role: 'button',
        'aria-label': n.label || 'Ancestor node',
      });

      group.appendChild(
        el('circle', {
          r: n.r,
          fill: n.filled ? '#C55A2E' : '#EFE6D8',
          stroke: n.isAncestor ? '#FFFFFF' : '#C55A2E',
          'stroke-width': n.isAncestor ? 4 : 3,
        })
      );

      if (n.isAncestor) {
        const star = el('text', {
          x: 0,
          y: 5,
          'text-anchor': 'middle',
          fill: '#FFFFFF',
          'font-size': 10,
          'font-weight': 700,
        });
        star.textContent = '★';
        group.appendChild(star);
      }

      if (n.label) {
        const label = el('text', {
          x: 0,
          y: n.r + 22,
          class: 'node-label' + (n.isAncestor ? ' node-label--strong' : ''),
        });
        label.textContent = n.label;
        group.appendChild(label);
      }

      // Interaction
      group.addEventListener('click', () => handleNodeClick(n));
      group.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNodeClick(n);
        }
      });

      svg.appendChild(group);
    });
  }

  function handleNodeClick(node) {
    if (node.id === 'C') {
      alert('⭐ Common Ancestor: The root of this lineage path.');
    } else if (node.id === 'A') {
      alert('User A profile: Elara Vance (Silverwood Branch)');
    } else if (node.id === 'B') {
      alert('User B profile: Arthur Vance (Silverwood Branch)');
    } else {
      alert('Intermediate ancestor node. Explore further in the Lineage Locator.');
    }
  }

  window.renderLineage = renderLineage;
})();