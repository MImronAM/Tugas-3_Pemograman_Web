Vue.component('do-tracking', {
  template: '#tpl-do-tracking',
  props: ['data'],
  data: function(){
    return { q: '', progressText: {} };
  },
  computed: {
    filtered: function(){
      var q = (this.q || '').trim().toLowerCase();
      if(!q) return this.data;
      return this.data.filter(function(d){
        return (d.nomorDO && d.nomorDO.toLowerCase().indexOf(q)!==-1) || (d.nim && d.nim.toLowerCase().indexOf(q)!==-1);
      });
    }
  },
  methods: {
    doSearch: function(){ /* computed updates */ },
    clearSearch: function(){ this.q=''; },
    formatRp: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    formatDate: function(ts){ if(!ts) return '-'; var d=new Date(ts); return d.getDate()+' '+d.toLocaleString('id-ID',{month:'long'})+' '+d.getFullYear(); },
    formatDatetime: function(ts){ var d=new Date(ts); return d.toLocaleString('id-ID'); },
    addProgress: function(index){
      var item = this.filtered[index];
      if(!item) return;
      var text = this.progressText[index];
      if(!text || !text.trim()) return;
      var obj = { ts: Date.now(), keterangan: text };
      this.$emit('update', { nomorDO: item.nomorDO, progress: obj });
      this.progressText[index] = '';
    }
  }
});
