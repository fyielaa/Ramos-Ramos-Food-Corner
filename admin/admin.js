const client = window.supabaseClient;
const $ = (id) => document.getElementById(id);
const message = (text, isError=false) => { const el=$('formMessage') || $('message'); if(el){el.textContent=text;el.classList.toggle('error',isError);} };

async function requireAdmin() {
  if (!client) { message('Add your Supabase URL and publishable key in js/supabase-config.js first.', true); return false; }
  const { data: { session } } = await client.auth.getSession();
  if (!session) { if (!location.pathname.endsWith('login.html')) location.href='login.html'; return false; }
  const { data, error } = await client.from('admin_users').select('user_id').eq('user_id',session.user.id).maybeSingle();
  if (error || !data) { await client.auth.signOut(); message('This account is not registered as an administrator.',true); if(!location.pathname.endsWith('login.html')) location.href='login.html'; return false; }
  return true;
}

if ($('loginForm')) {
 $('loginForm').addEventListener('submit', async e => { e.preventDefault(); if(!client){message('Configure Supabase first.',true);return;} const {error}=await client.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value}); if(error){message(error.message,true);return;} const {data:{session}}=await client.auth.getSession(); const {data:admin}=await client.from('admin_users').select('user_id').eq('user_id',session.user.id).maybeSingle(); if(!admin){await client.auth.signOut();message('This account is not an administrator.',true);return;} location.href='dashboard.html'; });
}

if ($('logoutBtn')) {
 (async()=>{if(await requireAdmin()) await loadProducts();})();
 $('logoutBtn').addEventListener('click', async () => {
    const { error } = await client.auth.signOut({ scope: 'global' });

    if (error) {
        message(error.message, true);
        return;
    }

    location.href = 'login.html';
});
 $('productForm').addEventListener('submit',saveProduct);
 $('cancelEditBtn').addEventListener('click',resetForm);
}

async function loadProducts(){
 const {data,error}=await client.from('products').select('*').order('created_at',{ascending:false});
 if(error){$('productsTable').innerHTML=`<tr><td colspan="5">${escapeHtml(error.message)}</td></tr>`;return;}
 $('productCount').textContent=data.length; $('availableCount').textContent=data.filter(p=>p.is_available).length; 
 $('productsTable').innerHTML=data.map(p=>`<tr><td><div class="product-cell">${p.image_url?`<img src="${escapeAttr(p.image_url)}" alt="">`:''}<strong>${escapeHtml(p.name)}</strong></div></td><td>${escapeHtml(p.category||'—')}</td><td>₱${Number(p.price).toFixed(2)}</td><td><span class="status ${p.is_available?'on':'off'}">${p.is_available?'Available':'Hidden'}</span></td><td><button class="text-btn" data-edit="${p.id}">Edit</button><button class="text-btn danger" data-delete="${p.id}">Delete</button></td></tr>`).join('') || '<tr><td colspan="5">No products yet. Add your first product above.</td></tr>';
 $('productsTable').querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>editProduct(data.find(p=>String(p.id)===b.dataset.edit))));
 $('productsTable').querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',()=>deleteProduct(b.dataset.delete)));
}

async function saveProduct(e){
 e.preventDefault(); message('Saving…'); const id=$('productId').value; const payload={name:$('productName').value.trim(),category:$('productCategory').value.trim(),price:Number($('productPrice').value),description:$('productDescription').value.trim(),is_available:$('productAvailable').checked};
 try { payload.price_options = JSON.parse($('priceOptions').value.trim() || '[]'); if (!Array.isArray(payload.price_options) || payload.price_options.some(x => !x || typeof x.size !== 'string' || !Number.isFinite(Number(x.price)) || Number(x.price) < 0)) throw new Error('Each price option needs a size and a non-negative price.'); payload.price_options = payload.price_options.map(x => ({size:x.size,price:Number(x.price)})); } catch(err) { message('Invalid price options JSON: '+err.message,true); return; }
 if(!payload.name||!payload.category||!Number.isFinite(payload.price)||payload.price<0){message('Please provide a valid name, category, and price.',true);return;}
 const file=$('productImage').files[0];
 if(file){if(!file.type.startsWith('image/')){message('Please choose an image file.',true);return;} if(file.size>5*1024*1024){message('Image must be 5 MB or smaller.',true);return;} const ext=(file.name.split('.').pop()||'jpg').toLowerCase(); const path=`products/${crypto.randomUUID()}.${ext}`; const {error:uploadError}=await client.storage.from('product-images').upload(path,file,{upsert:false,contentType:file.type}); if(uploadError){message(uploadError.message,true);return;} const {data:urlData}=client.storage.from('product-images').getPublicUrl(path); payload.image_url=urlData.publicUrl; }
 const query=id?client.from('products').update(payload).eq('id',id):client.from('products').insert(payload); const {error}=await query; if(error){message(error.message,true);return;} message('Product saved successfully.'); resetForm(false); await loadProducts();
}
function editProduct(p){$('productId').value=p.id;$('productName').value=p.name;$('productCategory').value=p.category||'';$('productPrice').value=p.price;$('productDescription').value=p.description||'';$('priceOptions').value=JSON.stringify(p.price_options||[],null,2);$('productAvailable').checked=p.is_available;$('saveProductBtn').textContent='Save changes';$('cancelEditBtn').hidden=false;window.scrollTo({top:0,behavior:'smooth'});}
function resetForm(clearMessage=true){$('productForm').reset();$('productId').value='';$('productAvailable').checked=true;$('saveProductBtn').textContent='Add product';$('cancelEditBtn').hidden=true;if(clearMessage)message('');}
async function deleteProduct(id){if(!confirm('Delete this product? This cannot be undone.'))return;const {error}=await client.from('products').delete().eq('id',id);if(error){message(error.message,true);return;}message('Product deleted.');await loadProducts();}
function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function escapeAttr(v=''){return escapeHtml(v);}
