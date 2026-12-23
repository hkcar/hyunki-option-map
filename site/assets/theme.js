(d=>{let t;try{t=localStorage.getItem("theme")}catch{}d.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"})(document.documentElement);
