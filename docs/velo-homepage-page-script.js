$w.onReady(function () {
  $w('#html3').onMessage((event) => {
    const data = event.data;
    if (data && data.action === 'setHeight') {
      try { $w('#html3').height = data.height; } catch(e) {}
      try { $w('#html3').style.height = data.height + 'px'; } catch(e) {}
      try { $w('#section13').style.height = data.height + 'px'; } catch(e) {}
    }
  });
});
