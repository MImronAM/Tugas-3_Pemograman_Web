Vue.component('app-modal', {
  template: '#tpl-app-modal',
  data: function(){
    return { visible:false, title:'', body:'', resolve:null };
  },
  methods: {
    show: function(title, body){
      var self = this;
      this.title = title || 'Konfirmasi';
      this.body = body || '';
      this.visible = true;
      return new Promise(function(res){ self.resolve = res; });
    },
    confirm: function(){ if(this.resolve) this.resolve(true); this.visible=false; this.resolve=null; },
    cancel: function(){ if(this.resolve) this.resolve(false); this.visible=false; this.resolve=null; }
  }
});
