Vue.component('ba-stock-table', {
  template: '#tpl-ba-stock-table',
  props: ['items','upbjjList'],
  data: function(){
    return {
      filters: { upbjj: '', kategori: '', reorder: false },
      sort: { key: 'judul', dir: 'asc' },
      form: { kode:'', judul:'', kategori:'', upbjj: (this.upbjjList && this.upbjjList[0]) || '', harga:0, qty:0, safety:0, lokasiRak:'' },
      editing: null,
      editModel: null
    };
  },
  computed: {
    kategoriOptions: function(){
      var set = new Set();
      var self = this;
      this.items.forEach(function(it){ if(!self.filters.upbjj || it.upbjj===self.filters.upbjj) set.add(it.kategori); });
      return Array.from(set);
    },
    filtered: function(){
      var f = this.filters;
      return this.items.filter(function(it){
        if(f.upbjj && it.upbjj !== f.upbjj) return false;
        if(f.kategori && it.kategori !== f.kategori) return false;
        if(f.reorder && !(it.qty < it.safety || it.qty === 0)) return false;
        return true;
      });
    },
    filteredSorted: function(){
      var arr = this.filtered.slice();
      var key = this.sort.key, dir = this.sort.dir;
      arr.sort(function(a,b){
        var va = a[key], vb = b[key];
        if(typeof va === 'string') va = va.toLowerCase();
        if(typeof vb === 'string') vb = vb.toLowerCase();
        if(va < vb) return dir==='asc' ? -1 : 1;
        if(va > vb) return dir==='asc' ? 1 : -1;
        return 0;
      });
      return arr;
    }
  },
  methods: {
    formatRp: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    resetFilters: function(){ this.filters = { upbjj:'', kategori:'', reorder:false }; this.sort = {key:'judul',dir:'asc'}; },
    doAdd: function(){
      if(!this.form.kode || !this.form.judul || !this.form.kategori || !this.form.upbjj || this.form.harga<=0 || this.form.qty<0 || this.form.safety<0){
        alert('Lengkapi semua field dengan data yang valid.'); return;
      }
      var payload = Object.assign({}, this.form);
      this.$emit('add', payload);
      // reset form
      this.form.kode=''; this.form.judul=''; this.form.kategori=''; this.form.harga=0; this.form.qty=0; this.form.safety=0; this.form.lokasiRak='';
    },
    startEdit: function(idx){
      var row = this.filteredSorted[idx];
      if(!row) return; // select by kode
      this.editing = row.kode;
      this.editModel = Object.assign({}, row);
    },
    doUpdate: function(){
      if(!this.editModel.judul || !this.editModel.kategori || !this.editModel.upbjj || this.editModel.harga<=0 || this.editModel.qty<0 || this.editModel.safety<0){
        alert('Lengkapi semua field dengan data yang valid.'); return;
      }
      var payload = Object.assign({}, this.editModel);
      this.$emit('update', payload);
      this.editing = null; this.editModel = null;
    },
    cancelEdit: function(){ this.editing = null; this.editModel = null; },
    confirmDelete: function(idx){
      var row = this.filteredSorted[idx];
      var self = this;
      if(!row || !row.judul) return;
      this.$root.$refs.modal.show('Hapus Item', '<p>Yakin ingin menghapus <strong>'+row.judul+'</strong>?</p>').then(function(ok){
        if(ok) self.$emit('delete', row.kode);
      });
    }
    ,rowClass: function(row){
      if(row.qty === 0) return 'tr-empty';
      if(row.qty < row.safety) return 'tr-low';
      return '';
    }
  }
});
