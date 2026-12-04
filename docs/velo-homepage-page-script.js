$w.onReady(function () {
  // section13 (comp-mn2dt7s1) is taller than the HTML Component iframe inside it.
  // Setting its background to mist (#CFDDDF) hides the gap at the bottom.
  try { $w('#section13').style.backgroundColor = '#CFDDDF'; } catch(e) {}
});
