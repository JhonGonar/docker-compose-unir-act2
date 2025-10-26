function app(){
  return {
    items: [],
    newText: '',
    loading: false,
    apiBase: '/api', // nginx proxy to backend
    async fetchItems(){
      this.loading = true;
      try {
        const res = await fetch(this.apiBase + '/items');
        this.items = await res.json();
      } catch(e){
        console.error(e);
        alert('Error cargando items');
      } finally { this.loading = false; }
    },
    async createItem(){
      if(!this.newText) return;
      const res = await fetch(this.apiBase + '/items', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({text: this.newText})
      });
      if(res.ok){
        this.newText = '';
        await this.fetchItems();
      } else {
        alert('Error creando item');
      }
    },
    async deleteItem(id){
      const res = await fetch(this.apiBase + '/items/' + id, { method: 'DELETE' });
      if(res.ok) await this.fetchItems(); else alert('Error eliminando');
    },
    init(){
      this.fetchItems();
    }
  }
}
document.addEventListener('alpine:init', () => {
  // de mentiras
});
