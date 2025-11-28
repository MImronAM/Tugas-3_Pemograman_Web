Vue.component('status-badge', {
  template: '#tpl-status-badge',
  props: ['qty','safety','catatanHtml'],
  computed: {
    label: function(){
      if(this.qty === 0) return 'Kosong';
      if(this.qty < this.safety) return 'Menipis';
      return 'Aman';
    },
    cls: function(){
      if(this.qty === 0) return 'kosong';
      if(this.qty < this.safety) return 'menipis';
      return 'aman';
    }
  }
});
