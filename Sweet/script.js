document.addEventListener("DOMContentLoaded", () => {
  const startScreen = document.getElementById("start-screen");
  const secondScreen = document.getElementById("second-screen");
  const popupCharacter = document.getElementById("popup-character");
  const chatText = document.getElementById("chat-text");
  const nextBtn = document.getElementById("nextBtn");
  const startBtn = document.getElementById("startBtn");
  const bgMusic = document.getElementById("bgMusic");
  const loveMusic = document.getElementById("loveMusic"); // 🎵 Musik kedua
  const cards = document.querySelectorAll(".game-card");
  const carousel = document.querySelector(".carousel-3d");
  const gameIcon = document.querySelector(".game-icon");
  const homeIcon = document.querySelector(".home-icon");

  // 🎵 Elemen halaman ketiga (Matcha Page)
  const thirdScreen = document.getElementById("third-screen");
  const gameMusic = document.getElementById("gameMusic");
  const photoIcon = document.querySelector(".photo-icon");
  const messageIcon = document.querySelector(".message-icon");
  const messagePopup = document.getElementById("message-popup");
  const closeMessageBtn = document.getElementById("close-message");
  const thirdPopup = document.getElementById("third-popup");
  const thirdChatText = document.getElementById("third-chat-text");
  const thirdNextBtn = document.getElementById("third-nextBtn");

  // 🎠 Tombol play & pause carousel
  const playBtn = document.getElementById("play-carousel");
  const pauseBtn = document.getElementById("pause-carousel");

  const messages = [
    "Hallo elvira, Selamat datang di galeri foto HappyLens",
    "Tombol play nya jangan ditekan dulu ya tunggu pesan ini habis",
    "Sebelumnya perkenalkan saya aqif cute sebagai moderator alias pengirim pesan bot disini atau sebagai calon masa depan kamu anjayy wkwkwk",
    "Diroom ini kamu bisa mendengar musik sambil melihat foto yang lucu, yang sudah terabadikan dari kamera terus aku tempel deh disini biar makin berwarna",
    "Ya aku cuma pilih beberapa aja, tapi ini sebagai sample buat pameran pertama yang ada di website HappyLens yang sangat sangat spesial buat kamu",
    "Meskipun isinya gak mewah bangett tapi semoga kamu suka yaa dengan hasil karya anak abah dan mama ini yang jauhh dari rumah kamu"
  ];

  let msgIndex = 0;
  let angle = 0;
  let loveInterval;
  let loveActive = false; // 🔒 Supaya love hanya aktif setelah tombol Play ditekan
  const numCards = cards.length;
  const step = 360 / numCards;

 // Tata posisi awal kartu membentuk lingkaran 3D (lebih renggang)
  cards.forEach((card, i) => {
  const rotation = i * step;
  card.style.transform = `rotateY(${rotation}deg) translateZ(450px)`; // dari 300 → 450
});


  // 💖 Efek love melayang
  function createFloatingLove() {
    const heart = document.createElement("div");
    heart.classList.add("floating-love");
    heart.textContent = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    const size = Math.random() * 20 + 20;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${Math.random() * 3 + 4}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
  }

  // 🌸 Tombol START ditekan
  startBtn.addEventListener("click", () => {
    startScreen.style.opacity = "0";
    setTimeout(() => {
      startScreen.style.display = "none";
      secondScreen.classList.remove("hidden");
      secondScreen.classList.add("show");

      bgMusic.volume = 0.5;
      bgMusic.play().catch(() => console.log("Autoplay diblokir."));
      setTimeout(() => popupCharacter.classList.add("show"), 1000);
      // ❌ Hilangkan animasi love dari awal (baru aktif saat Play)
    }, 800);
  });

  // Tombol Next pop-up halaman kedua
  nextBtn.addEventListener("click", () => {
    msgIndex++;
    if (msgIndex < messages.length) {
      chatText.textContent = messages[msgIndex];
    } else {
      nextBtn.style.display = "none";
      chatText.textContent = "Udah segitu aja, Sekarang tekan play dan selamat menikmati dan jangan lupa tersenyum💕";
    }
  });

  // 🎠 PLAY / PAUSE CAROUSEL
  if (playBtn && pauseBtn && carousel) {
    playBtn.addEventListener("click", () => {
      carousel.classList.add("playing");

      // 🎵 Jalankan musik kedua hanya sekali
      loveMusic.volume = 0.6;
      loveMusic.play().catch(() => console.log("Autoplay diblokir."));

      // 💖 Jalankan animasi love hanya sekali
      if (!loveActive) {
        loveActive = true;
        loveInterval = setInterval(createFloatingLove, 400);
      }
    });

    pauseBtn.addEventListener("click", () => {
      carousel.classList.remove("playing");
      // ❌ Tidak menghentikan love atau musik
    });
  }

  // 🎮 Klik ikon game → buka halaman matcha
  gameIcon.addEventListener("click", () => {
    clearInterval(loveInterval);
    loveActive = false;
    secondScreen.classList.remove("show");
    secondScreen.classList.add("hidden");
    bgMusic.pause();
    loveMusic.pause(); // 🔇 Musik kedua ikut berhenti saat pindah halaman

    thirdScreen.classList.remove("hidden");
    thirdScreen.classList.add("show");
    thirdPopup.classList.add("show"); // untuk munculkan

    gameMusic.currentTime = 0;
    gameMusic.volume = 0.4;
    gameMusic.play().catch(() => console.log("Autoplay diblokir."));
  });

  // 📸 Klik ikon foto → kembali ke halaman kedua
  photoIcon.addEventListener("click", () => {
    thirdScreen.classList.remove("show");
    thirdScreen.classList.add("hidden");

    gameMusic.pause();
    secondScreen.classList.remove("hidden");
    secondScreen.classList.add("show");
    bgMusic.play().catch(() => console.log("Autoplay diblokir."));
  });

  // 🏠 Klik ikon Home → kembali ke halaman utama
  homeIcon.addEventListener("click", () => {
    bgMusic.pause();
    gameMusic.pause();
    loveMusic.pause();
    clearInterval(loveInterval);
    window.location.reload();
  });

  // 📩 Klik ikon pesan → tampilkan popup
  messageIcon.addEventListener("click", () => {
    messagePopup.classList.add("show");
  });

  // ❌ Klik tombol close → tutup popup pesan
  closeMessageBtn.addEventListener("click", () => {
    messagePopup.classList.remove("show");
  });

  // 🧋 Pop-up karakter halaman ketiga
  const thirdMessages = [
    "Eh hai elvira ketemu lagi kita disini wkwkwk",
    "Nahh disini akan menjadi ruang mini games yang bakal temani kamu kalo lagi bosen",
    "Ya meskipun game nya gak sebanyak di roblox atau gak seseru game-game yang ada diAppstoremu tapi aku ciptakan game ini dengan versi yang berbeda",
    "Mungkin menurutmu game nya game bocil atau ular2 seperti di nokia atau sejenisnya",
    "Tapi no no sayangkuu ini game akan tercipta dengan spesial atau bisa dibilang game versi aqif cute wkwkwk",
    "Jangan lupa icon pesan dipojok kanan bawah ditekan ya",
    "Udah ah segitu aja muach"
  ];

  let thirdMsgIndex = 0;
  thirdNextBtn.addEventListener("click", () => {
    thirdMsgIndex++;
    if (thirdMsgIndex < thirdMessages.length) {
      thirdChatText.textContent = thirdMessages[thirdMsgIndex];
    } else {
      thirdNextBtn.style.display = "none";
      thirdChatText.textContent = "Selamat menikmati Mini Games bernuansa matcha 🌿✨";
    }
  });
});
