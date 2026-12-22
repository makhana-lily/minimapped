//sets the logo up before the page draws, so it doesn't jump
if (!/^#(guess|draw|music|free|kartography|pr-)/.test(location.hash)) {
  document.getElementById("top-logo").classList.add("on-home");
  document.querySelector(".topbar-center").classList.add("on-home");
}
