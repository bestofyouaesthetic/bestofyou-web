// Simple offline dashboard app
const STORAGE_KEY = 'secretariat.links.v1'
const USER_LINKS_KEY = 'secretariat.userLinks.v1'

let defaultLinks = []
let links = []

// Load hardcoded links from JSON file
async function loadDefaultLinks(){
  try{
    const response = await fetch('links.json')
    defaultLinks = await response.json()
    // Mark all default links
    defaultLinks.forEach(link => {
      link.source = 'default'
      if(!link.id.startsWith('default-')) link.id = 'default-' + link.id
    })
    return defaultLinks
  }catch(e){
    console.error('Failed to load default links:', e)
    return []
  }
}

function genId(){return 'user-' + Math.random().toString(36).slice(2,9) + Date.now().toString(36)}

// Load user-added/modified links from localStorage
function loadUserLinks(){
  try{
    const raw = localStorage.getItem(USER_LINKS_KEY)
    if(!raw) return []
    const userLinks = JSON.parse(raw)
    // Mark all user links
    userLinks.forEach(link => link.source = 'user')
    return userLinks
  }catch(e){
    console.error('load error', e)
    return []
  }
}

// Save only user-added/modified links
function saveUserLinks(userLinks){
  localStorage.setItem(USER_LINKS_KEY, JSON.stringify(userLinks))
}

// Get all links (default + user)
function getAllLinks(){
  const userLinks = loadUserLinks()
  // Merge: user links override defaults with same ID, or add new ones
  const merged = [...defaultLinks]
  userLinks.forEach(userLink => {
    const idx = merged.findIndex(l => l.id === userLink.id)
    if(idx >= 0){
      merged[idx] = {...userLink, source: 'modified'} // Mark as modified default
    }else{
      merged.push(userLink) // New user link
    }
  })
  return merged
}

// elements
const linksEl = document.getElementById('links')
const categoriesEl = document.getElementById('categories')
const addBtn = document.getElementById('addBtn')
const modal = document.getElementById('modal')
const modalTitle = document.getElementById('modalTitle')
const titleInput = document.getElementById('titleInput')
const urlInput = document.getElementById('urlInput')
const categoryInput = document.getElementById('categoryInput')
const saveBtn = document.getElementById('saveBtn')
const cancelBtn = document.getElementById('cancelBtn')
const search = document.getElementById('search')
const clearBtn = document.getElementById('clearBtn')
const exportBtn = document.getElementById('exportBtn')
const importBtn = document.getElementById('importBtn')
const fileInput = document.getElementById('fileInput')

let editId = null

function render(){
  const q = search.value.trim().toLowerCase()
  // categories
  const cats = [...new Set(links.map(l=>l.category||'Uncategorized'))]
  categoriesEl.innerHTML = ''
  const allLi = document.createElement('li')
  allLi.textContent = 'All ('+links.length+')'
  allLi.onclick = ()=>{renderLinks(links)}
  categoriesEl.appendChild(allLi)
  cats.forEach(c=>{
    const li = document.createElement('li')
    const count = links.filter(l=> (l.category||'Uncategorized')===c).length
    li.textContent = `${c} (${count})`
    li.onclick = ()=> renderLinks(links.filter(l=> (l.category||'Uncategorized')===c))
    categoriesEl.appendChild(li)
  })

  // initial links render with search
  const filtered = links.filter(l=>{
    if(!q) return true
    return (l.title||'').toLowerCase().includes(q) || (l.url||'').toLowerCase().includes(q) || (l.category||'').toLowerCase().includes(q)
  })
  renderLinks(filtered)
}

function renderLinks(arr){
  linksEl.innerHTML = ''
  if(arr.length===0){
    linksEl.innerHTML = `<p class="muted">No links yet. Use + Add link to create one.</p>`
    return
  }
  arr.forEach(l=>{
    const c = document.createElement('div')
    c.className = 'card'
    
    // Add badge for user-created/modified links
    let badge = ''
    if(l.source === 'user'){
      badge = '<span style="display:inline-block;background:var(--gold);color:#000;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:600;">CUSTOM</span>'
    }else if(l.source === 'modified'){
      badge = '<span style="display:inline-block;background:var(--gold-dark);color:#fff;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:600;">EDITED</span>'
    }
    
    // Show edit/remove buttons only for user-created or modified links
    const isEditable = l.source === 'user' || l.source === 'modified'
    const editRemoveButtons = isEditable ? `
      <button class="secondary" onclick="editLink('${l.id}')">Edit</button>
      <button class="danger" onclick="removeLink('${l.id}')">Remove</button>
    ` : ''
    
    c.innerHTML = `
      <div class="card-content">
        <div class="card-info">
          <h3>
            ${escapeHtml(l.title)}
            ${badge}
          </h3>
          <p title="${escapeHtml(l.url)}">${escapeHtml(l.url)}</p>
        </div>
        <span class="category-badge">${escapeHtml(l.category||'Uncategorized')}</span>
      </div>
      <div class="actions">
        <button onclick="openLink('${l.url}')">Open</button>
        ${editRemoveButtons}
      </div>
    `
    linksEl.appendChild(c)
  })
}

function escapeHtml(s){
  return (s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}

window.openLink = function(url){
  // open in new tab if online, otherwise still works (browser will attempt)
  const safe = url.startsWith('http') ? url : 'https://'+url
  window.open(safe, '_blank')
}

window.editLink = function(id){
  const item = links.find(x=>x.id===id)
  if(!item) return
  editId = id
  modalTitle.textContent = 'Edit Link'
  titleInput.value = item.title
  urlInput.value = item.url
  categoryInput.value = item.category||''
  modal.classList.remove('hidden')
}

window.removeLink = function(id){
  if(!confirm('Remove this link?')) return
  
  // If it's a default link, just mark it as removed in user prefs
  // If it's a user link, remove it completely
  const userLinks = loadUserLinks()
  
  if(id.startsWith('default-')){
    // Add a "removed" marker for default links
    const removed = {id, _removed: true, source: 'user'}
    const existing = userLinks.findIndex(l => l.id === id)
    if(existing >= 0){
      userLinks[existing] = removed
    }else{
      userLinks.push(removed)
    }
  }else{
    // Remove user-created link
    const idx = userLinks.findIndex(l => l.id === id)
    if(idx >= 0) userLinks.splice(idx, 1)
  }
  
  saveUserLinks(userLinks)
  links = getAllLinks().filter(l => !l._removed)
  render()
}

addBtn.addEventListener('click', ()=>{
  editId = null
  modalTitle.textContent = 'Add Link'
  titleInput.value = ''
  urlInput.value = ''
  categoryInput.value = ''
  modal.classList.remove('hidden')
})

cancelBtn.addEventListener('click', ()=> modal.classList.add('hidden'))

saveBtn.addEventListener('click', ()=>{
  const title = titleInput.value.trim() || urlInput.value.trim()
  let url = urlInput.value.trim()
  const category = categoryInput.value.trim()
  if(!url) return alert('Please provide a URL')
  if(!/^https?:\/\//i.test(url)) url = 'https://'+url

  const userLinks = loadUserLinks()
  
  if(editId){
    // Editing existing link
    const newLink = {
      id: editId,
      title,
      url,
      category,
      source: 'user'
    }
    
    const idx = userLinks.findIndex(l => l.id === editId)
    if(idx >= 0){
      userLinks[idx] = newLink
    }else{
      userLinks.push(newLink)
    }
  }else{
    // Adding new link
    userLinks.push({
      id: genId(),
      title,
      url,
      category,
      source: 'user'
    })
  }
  
  saveUserLinks(userLinks)
  links = getAllLinks().filter(l => !l._removed)
  modal.classList.add('hidden')
  render()
})

search.addEventListener('input', render)

clearBtn.addEventListener('click', ()=>{
  if(!confirm('Clear all your CUSTOM and EDITED links from browser storage?\n\n⚠️ This will remove only locally stored links.\n✓ Default links from links.json will remain safe.')) return
  localStorage.removeItem(USER_LINKS_KEY)
  links = getAllLinks().filter(l => !l._removed)
  render()
})

exportBtn.addEventListener('click', ()=>{
  // Export only user links for migration purposes
  const userLinks = loadUserLinks().filter(l => !l._removed)
  const data = JSON.stringify(userLinks, null, 2)
  const blob = new Blob([data], {type:'application/json'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'secretariat-user-links.json'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
  
  if(userLinks.length > 0){
    alert(`Exported ${userLinks.length} custom/edited links for manual migration`)
  }else{
    alert('No custom links to export')
  }
})

importBtn.addEventListener('click', ()=> fileInput.click())

fileInput.addEventListener('change', (e)=>{
  const f = e.target.files && e.target.files[0]
  if(!f) return
  const r = new FileReader()
  r.onload = ()=>{
    try{
      const parsed = JSON.parse(r.result)
      if(!Array.isArray(parsed)) throw new Error('Invalid format')
      
      // Import as user links
      parsed.forEach(p => {
        if(!p.id) p.id = genId()
        p.source = 'user'
      })
      
      // Merge with existing user links
      const existingUserLinks = loadUserLinks()
      const merged = [...existingUserLinks, ...parsed]
      
      saveUserLinks(merged)
      links = getAllLinks().filter(l => !l._removed)
      render()
      alert('Imported ' + parsed.length + ' links as custom links')
    }catch(err){ alert('Import failed: '+err.message) }
  }
  r.readAsText(f)
  e.target.value = '' // Reset file input
})

// keyboard shortcuts
document.addEventListener('keydown', (e)=>{
  if(e.key==='/' && !e.metaKey && !e.ctrlKey){
    e.preventDefault(); search.focus();
  }
  if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){
    e.preventDefault(); search.focus();
  }
})

// Initialize app
async function init(){
  await loadDefaultLinks()
  links = getAllLinks().filter(l => !l._removed)
  render()
}

init()
