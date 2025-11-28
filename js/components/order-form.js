Vue.component('order-form', {
  template: '#tpl-order-form',
  props: ['paket','ekspedisi'],
  data: function(){
    return {
      model: { nim:'', nama:'', ekspedisiKode:'', paketKode:'', tanggalKirim: this.todayISO() }
    };
  },
  computed: {
    selectedPaket: function(){
      return this.paket.find(function(p){ return p.kode === this.model.paketKode; }.bind(this)) || null;
    }
  },
  methods: {
    todayISO: function(){
      var d = new Date();
      return d.toISOString().substr(0,10);
    },
    formatRp: function(v){ return 'Rp ' + (v||0).toLocaleString('id-ID'); },
    onPaketChange: function(){ /* reactive show selectedPaket */ },
    submitForm: function(){
      if(!this.model.nim || !this.model.nama || !this.model.ekspedisiKode || !this.model.paketKode){
        alert('Lengkapi semua field.'); return;
      }
      var paket = this.paket.find(function(p){ return p.kode === this.model.paketKode; }.bind(this));
      var ekspedisiObj = this.ekspedisi.find(function(e){ return e.kode === this.model.ekspedisiKode; }.bind(this));
      var payload = {
        nim: this.model.nim,
        nama: this.model.nama,
        ekspedisi: ekspedisiObj ? ekspedisiObj.nama : this.model.ekspedisiKode,
        paketKode: paket ? paket.kode : this.model.paketKode,
        paketNama: paket ? paket.nama : '',
        tanggalKirim: this.model.tanggalKirim ? new Date(this.model.tanggalKirim).getTime() : Date.now(),
        totalHarga: paket ? paket.harga : 0
      };
      this.$emit('created', payload);
      // reset form
      this.model = { nim:'', nama:'', ekspedisiKode:'', paketKode:'', tanggalKirim:this.todayISO() };
    }
  }
});
