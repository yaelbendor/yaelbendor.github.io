// Picks the right CV PDF for each site (/3d, /ai, /motion; the main site keeps its default link).
// Kept in its own file so edits to index.html can't silently drop it.
(function(){
  var p=location.pathname.toLowerCase(), q=location.search.toLowerCase();
  function is(n){ return new RegExp("^/"+n+"(/|$)").test(p) || new RegExp("[?&]"+n+"(&|$)").test(q); }
  var f = is("3d") ? "Yael_Ben-Dor_3D_Resume.pdf"
        : is("ai") ? "Yael_Ben-Dor_AI_Resume.pdf"
        : is("motion") ? "Yael_Ben-Dor_Motion_Resume.pdf" : null;
  var a=document.getElementById("cvLink");
  if(a && f) a.href=f+"?v=20261201f";
})();
