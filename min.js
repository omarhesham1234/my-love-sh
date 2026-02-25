const secretPassword = "15/9"; 
let i = 0;
let text = "شهودتي... إنتي أجمل حاجة حصلتلي ❤️";
let isPlaying = false; // حالة الموسيقى

// 1. الدخول بالباسورد
function checkPassword(){
    let input = document.getElementById("passwordInput").value;
    if(input === secretPassword){
        document.getElementById("lockScreen").style.opacity = "0";
        setTimeout(() => {
            document.getElementById("lockScreen").style.display = "none";
            document.getElementById("navbar").style.display = "flex";
            document.getElementById("mainContent").style.display = "block";
            typingEffect();
        }, 1000);
    } else {
        document.getElementById("errorMsg").innerText = "الباسورد غلط يا روحي ❌";
    }
}

// 2. تأثير الكتابة التلقائية
function typingEffect(){
    if(i < text.length){
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 80);
    }
}

// 3. التنقل بين الصفحات
function showSection(sectionId) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => {
        sec.style.display = "none";
        sec.classList.remove('active');
    });
    const target = document.getElementById(sectionId);
    if(target) {
        target.style.display = "block";
        setTimeout(() => target.classList.add('active'), 50);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// 4. وظيفة مطر القلوب (Heart Rain)
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerHTML = '❤️'; 
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    heart.style.fontSize = Math.random() * 20 + 10 + 'px';
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// 5. فتح الرسالة السرية وتشغيل مطر القلوب
function revealSecret() {
    const msg = document.getElementById("secretMessage");
    const btn = document.getElementById("revealBtn");
    msg.classList.toggle("active");
    
    if(msg.classList.contains("active")) {
        btn.innerHTML = "اقفلي قلبي تاني ❤️";
        
        // تشغيل مطر القلوب لمدة 5 ثواني فور فتح الرسالة
        let heartInterval = setInterval(createHeart, 200);
        setTimeout(() => clearInterval(heartInterval), 5000);
        
        setTimeout(() => msg.scrollIntoView({behavior: 'smooth', block: 'start'}), 400);
    } else {
        btn.innerHTML = "افتحي قلبي ❤️";
    }
}

// 6. تشغيل وإيقاف موسيقى عمرو دياب
function toggleMusic() {
    const audio = document.getElementById("bgMusic");
    const btnIcon = document.getElementById("btnIcon");
    const musicCard = document.querySelector(".music-card");
    
    if (isPlaying) {
        audio.pause();
        btnIcon.innerHTML = "▶";
        musicCard.classList.remove("playing"); // يوقف الـ Visualizer
    } else {
        audio.play().catch(e => console.log("تأكد من وجود ملف amr.mp3"));
        btnIcon.innerHTML = "⏸";
        musicCard.classList.add("playing"); // يشغل الـ Visualizer
    }
    isPlaying = !isPlaying;
}

// 7. المشهد السينمائي النهائي
function cinema() {
    const cinemaDiv = document.getElementById("cinemaEnd");
    const textContainer = document.getElementById("finalText");
    const finalSentence = "شهودتي ❤️... أنا اخترتك... ومش ناوي أغير اختياري أبداً. إنتي الحلم اللي بقا حقيقة.";
    
    cinemaDiv.style.display = "flex";
    textContainer.innerHTML = "";
    let j = 0;
    
    function typeFinalText() {
        if (j < finalSentence.length) {
            textContainer.innerHTML += finalSentence.charAt(j);
            j++;
            setTimeout(typeFinalText, 100); 
        }
    }
    setTimeout(typeFinalText, 1000);
}

// 8. إغلاق شاشة السينما
function closeCinema() {
    document.getElementById("cinemaEnd").style.display = "none";
}

// 9. البصمة الوهمية (الفانكشن اللي بتناديها من الـ HTML)
function fakeScan(){
    document.getElementById("errorMsg").innerText="تم التعرف على البصمة يا اوزعتي 😌 اكتبي الباسورد بقا ❤️";
}