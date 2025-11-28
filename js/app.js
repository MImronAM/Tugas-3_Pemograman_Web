new Vue({
  el: '#app',
  data: function(){
    return {
      tab: 'stok',
      state: {
        stok: [],
        upbjjList: [],
        paket: [],
        tracking: [],
        pengirimanList: []
      }
    };
  },
  created: function(){
    var self = this;
    ApiService.loadData().then(function(data){
      self.state.stok = data.stok || [];
      self.state.upbjjList = data.upbjjList || [];
      self.state.paket = data.paket || [];
      self.state.tracking = data.tracking || [];
      self.state.pengirimanList = data.pengirimanList || [];
    }).catch(function(err){
      console.error(err); alert('Gagal memuat data. Cek console.');
    });
  },
  methods: {
    formatRp: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    handleAddStock: function(payload){
      if(this.state.stok.find(function(s){ return s.kode === payload.kode; })){
        alert('Kode sudah ada'); return;
      }
      payload.harga = Number(payload.harga) || 0;
      payload.qty = Number(payload.qty) || 0;
      payload.safety = Number(payload.safety) || 0;
      payload.catatanHTML = payload.catatanHTML || '';
      this.state.stok.push(payload);
    },
    handleUpdateStock: function(payload){
      var idx = this.state.stok.findIndex(function(s){ return s.kode === payload.kode; });
      if(idx === -1) return;
      Vue.set(this.state.stok, idx, payload);
    },
    handleDeleteStock: function(kode){
      var idx = this.state.stok.findIndex(function(s){ return s.kode === kode; });
      if(idx === -1) return;
      this.state.stok.splice(idx,1);
    },
    
    handleNewDO: function(payload){
      var year = new Date().getFullYear();
      var seq = 1;
      var last = (this.state.tracking.slice().reverse()[0] || {}).nomorDO;
      if(last && last.indexOf('DO'+year+'-')===0){
        var parts = last.split('-');
        var n = parseInt(parts[1]) || 0; seq = n + 1;
      } else {
        
        var arr = this.state.tracking.filter(function(t){ return t.nomorDO && t.nomorDO.indexOf('DO'+year+'-')===0; });
        if(arr.length){
          var max = arr.reduce(function(acc,t){ var p = parseInt(t.nomorDO.split('-')[1]) || 0; return Math.max(acc,p); },0);
          seq = max + 1;
        }
      }
      var seqStr = (''+seq).padStart(3,'0');
      var nomor = 'DO' + year + '-' + seqStr;
      var obj = Object.assign({ nomorDO: nomor, progress: [] }, payload);
      this.state.tracking.push(obj);
      this.tab = 'tracking';
    },
    handleUpdateTracking: function(payload){
      var idx = this.state.tracking.findIndex(function(t){ return t.nomorDO === payload.nomorDO; });
      if(idx === -1) return;
      var item = this.state.tracking[idx];
      item.progress = item.progress || [];
      item.progress.push(payload.progress);
      Vue.set(this.state.tracking, idx, item);
    }
  }
});
