// Simple service to load the JSON data
var ApiService = (function(){
  function loadData(){
    return fetch('data/dataBahanAjar.json').then(function(r){
      if(!r.ok) throw new Error('Gagal load data');
      return r.json();
    });
  }
  return { loadData: loadData };
})();
