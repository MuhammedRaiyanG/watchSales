
function orderNow(watchName) {
    localStorage.setItem("selectedWatch", watchName);
    window.location.href = "order.html";
}
