
  // Lấy nút
  const backToTopBtn = document.getElementById("dautrang");

  // Hiện nút khi cuộn xuống 200px
  window.addEventListener("scroll", () => {
    if (window.scrollY > 175) {
      backToTopBtn.style.display = "block";
    } else {
      backToTopBtn.style.display = "none";
    }
  });

  // Khi click vào nút thì cuộn lên đầu
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth" // cuộn mượt
    });
  });

 