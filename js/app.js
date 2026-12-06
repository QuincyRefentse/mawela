/* =========================================================
   Main Application Logic
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Render Featured Profile
  const profileContainer = document.getElementById('member-profile');
  if (profileContainer && window.MAWELA_DATA) {
    const member = window.MAWELA_DATA.members.find(m => m.id === window.MAWELA_DATA.featuredMemberId);
    
    if (member) {
      // Find parents
      const parents = window.MAWELA_DATA.members.filter(p => member.parentIds.includes(p.id));
      
      // Determine avatar content
      const avatarContent = member.photo 
        ? `<img src="${member.photo}" alt="${member.fullName}" onerror="this.style.display='none'; this.parentElement.innerText='${member.fullName.charAt(0)}'">` 
        : member.fullName.charAt(0);

      profileContainer.innerHTML = `
        <div class="profile-header">
          <div class="avatar-large">${avatarContent}</div>
          <div class="profile-info">
            <h3>${member.fullName}</h3>
            <span class="branch-tag">${member.branch} Branch</span>
            <div class="profile-meta">
              <span class="meta-item"><span class="meta-label">Gen:</span> ${member.generation}rd</span>
              <span class="meta-item"><span class="meta-label">Loc:</span> ${member.location}</span>
            </div>
          </div>
        </div>
        <div class="bio-text">${member.bio}</div>
        <div class="lineage-links">
          ${parents.map(p => `<a href="#" class="lineage-link" onclick="alert('Navigating to ${p.fullName}')">← ${p.fullName}</a>`).join('')}
        </div>
      `;
    }
  }

  // 2. Render "Data DNA" Preview Snippet
  const dataPreview = document.getElementById('data-preview');
  if (dataPreview && window.MAWELA_DATA && window.MAWELA_DATA.members.length > 0) {
    const targetMember = window.MAWELA_DATA.members[0]; // Using Elias Mawela for the preview
    
    dataPreview.innerHTML = `
<pre style="margin:0; font-family: inherit; color: inherit;">
{
  <span class="key">id</span>: <span class="string">"${targetMember.id}"</span>,
  <span class="key">fullName</span>: <span class="string">"${targetMember.fullName}"</span>,
  <span class="key">generation</span>: <span class="number">${targetMember.generation}</span>,
  <span class="key">parentIds</span>: [<span class="string">"${targetMember.parentIds.join('", "')}"</span>],
  <span class="key">branch</span>: <span class="string">"${targetMember.branch}"</span>,
  <span class="key">whoAreYou</span>: <span class="string">"${targetMember.whoAreYou}"</span>
}</pre>
    `;

    // Render the mini profile preview inside the Data DNA card
    const miniProfile = document.getElementById('data-member-preview');
    if (miniProfile) {
      miniProfile.innerHTML = `
        <div class="data-member-preview">
          <div class="data-avatar">${targetMember.fullName.charAt(0)}${targetMember.fullName.split(' ')[1]?.charAt(0) || ''}</div>
          <div>
            <div class="data-name">${targetMember.fullName}</div>
            <div class="data-sub">${targetMember.branch} Branch · Gen ${targetMember.generation}</div>
          </div>
        </div>
        <button class="btn btn-sm btn-secondary" onclick="alert('Opening full profile for ${targetMember.fullName}')">View</button>
      `;
    }
  }

  // 3. Explore Lineage Button
  const exploreBtn = document.getElementById('explore-lineage-btn');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      alert('Zooming into lineage path...');
    });
  }
});