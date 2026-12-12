document.addEventListener('DOMContentLoaded', () => {
  
  if (!window.MAWELA_DATA) return;

  // 1. Render Featured Profile in the Directory Card
  const profileContainer = document.getElementById('member-profile');
  if (profileContainer) {
    // We'll feature Ennie Mawela for this example
    const member = window.MAWELA_DATA.members.find(m => m.id === 'M10'); 
    
    if (member) {
      const avatarContent = member.photo 
        ? `<img src="${member.photo}" alt="${member.fullName}" onerror="this.style.display='none'; this.parentElement.innerText='${member.fullName.charAt(0)}'">` 
        : member.fullName.charAt(0);

      profileContainer.innerHTML = `
        <div class="profile-header">
          <div class="avatar-large">${avatarContent}</div>
          <div class="profile-info">
            <h3>${member.fullName}</h3>
            <span class="branch-tag">${member.branch}</span>
            <div class="profile-meta">
              <span class="meta-item"><span class="meta-label">Status:</span> ${member.status}</span>
              <span class="meta-item"><span class="meta-label">Location:</span> ${member.location}</span>
            </div>
          </div>
        </div>
        <div class="bio-text">${member.bio}</div>
        <div class="lineage-links">
           <a href="#" class="lineage-link" onclick="alert('Viewing lineage of ${member.fullName}')">← View Lineage</a>
        </div>
      `;
    }
  }
});