window.onload = function() {
    let c = document.getElementById("cm");
    let i = document.getElementById("inch");
    c.oninput = function() {
        i.value = (c.value * 0.3937007874015748);
    };
    i.oninput = function() {
        c.value = (i.value / 0.3937007874015748);
    }
  };