let add_element = () => {
   const template = document.createElement("div");
   template.innerHTML = `   <div class="pop-ten">
   <div class="banner-box">
      <img src="https://khiladiadda-assets.s3.us-east-2.amazonaws.com/circle-xmark-solid.svg" class="cross" />
      <a href="https://khiladiadda-live.ap-south-1.linodeobjects.com/KhiladiAdda_2.1.4.apk" class="apk-href">
         <img src="./images/popup.png" class="desk-pop"
      />
      <img src="https://khiladiadda-assets.s3.us-east-2.amazonaws.com/mobile-popup.jpeg" class="android-pop"
      /></a>
   </div>
</div>`;

   document.body.appendChild(template);
};

add_element();
const category = document.querySelector(".category-box").lastChild.innerText;
const desk = document.querySelector(".desk-pop");
const app = document.querySelector(".android-pop");

if (category.includes("BGMI")) {
   desk.src = "https://d1mon18jetsxtl.cloudfront.net/bgi20_1680887985038-e90l5o939lg6hio5q.png";
   app.src = "https://d1mon18jetsxtl.cloudfront.net/bgi20mob_1680888034423-k0yp2xelg6hjq9j.png";
} else if (category.includes("FREE FIRE")) {
   desk.src = "https://d1mon18jetsxtl.cloudfront.net/ff20_1680887932265-e90l5o939lg6hhjfu.png";
   app.src = "https://d1mon18jetsxtl.cloudfront.net/ff20mob_1680888096037-k0yp2xelg6hl1t1.png";
} else if (category.includes("CRICKET")) {
   desk.src = "https://d1mon18jetsxtl.cloudfront.net/t20_1680888355120-k0yp2xelg6hqlps.png";
   app.src =
      "https://d1mon18jetsxtl.cloudfront.net/t20mob_1680888313634-k0yp2xelg6hpppf.png";
} else {
   desk.src = "https://d1mon18jetsxtl.cloudfront.net/adda20_1680886890285-e90l5o939lg6gv7fx.png";
   app.src =
      "https://d1mon18jetsxtl.cloudfront.net/adda20mobile_1680887237666-e90l5o939lg6h2nhe.png";
}

var iDiv = document.createElement("div");

iDiv.className = "blog-carousel";
const slides = document.getElementsByClassName("row")[0].appendChild(iDiv);

slides.innerHTML = ` <h5>Other Blogs</h5>
<div id="gallerySlider" class="gallery_slides">
<div class="slide_item">
<div class="slide_title">
   <a href="../IPL-2023-Nitish-Rana-and-co-looking-to-disrupt-Gujarat's-winning-streak/">
      <img src="../images/IPL-2023-Nitish-Rana-and-co-looking-to-disrupt-Gujarat's-winning-streak.jpg" />
   </a>
   <a class="read" href="../IPL-2023-Nitish-Rana-and-co-looking-to-disrupt-Gujarat's-winning-streak/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../Top-20-fantasy-cricket-apps-in-India/">
      <img src="../images/Top-20-fantasy-cricket-apps-in-India.webp" />
   </a>
   <a class="read" href="../Top-20-fantasy-cricket-apps-in-India/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../IOC-announces-Olympic-Esports-Series-2023-with-Singapore-to-host-its-finals/">
      <img src="../images/IOC-announces-Olympic-Esports-Series-2023-with-Singapore-to-host-its-finals.webp" />
   </a>
   <a class="read" href="../IOC-announces-Olympic-Esports-Series-2023-with-Singapore-to-host-its-finals/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../Border-Gavaskar-Trophy-Five-biggest-banters-in-India-vs-Australia/">
      <img src="../images/Border-Gavaskar-Trophy-Five-biggest-banters-in-India-vs-Australia.webp" />
   </a>
   <a class="read" href="../Border-Gavaskar-Trophy-Five-biggest-banters-in-India-vs-Australia/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../GOI-announces-e-gaming-policy-with-mandatory-players-verification/">
      <img src="../images/GOI-announces-e-gaming-policy-with-mandatory-players-verification.webp" />
   </a>
   <a class="read" href="../GOI-announces-e-gaming-policy-with-mandatory-players-verification/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../50-Unique-Stylish-Names-for-Free-Fire-Max-Players/">
      <img src="../images/50-Unique-Stylish-Names-for-Free-Fire-Max-Players.webp" />
   </a>
   <a class="read" href="../50-Unique-Stylish-Names-for-Free-Fire-Max-Players/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../Esports-recognised-as-a-part-of-multisport-event-by-GOI/">
      <img src="../images/Esports-recognised-as-a-part-of-multisport-event-by-GOI.webp" />
   </a>
   <a class="read" href="../Esports-recognised-as-a-part-of-multisport-event-by-GOI/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../3-Upcoming-Mobile-titles-that-can-revive-mobile-esports-in-India/">
      <img src="../images/3-Upcoming-Mobile-titles-that-can-revive-mobile-esports-in-India.webp" />
   </a>
   <a class="read" href="../3-Upcoming-Mobile-titles-that-can-revive-mobile-esports-in-India/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../50-Unique-Stylish-Names-for-BGMI-Players/">
      <img src="../images/50-Unique-Stylish-Names-for-BGMI-Players.webp" />
   </a>
   <a class="read" href="../How-to-Fix-the-Transaction-failed-2999-error-in-FF-MAX/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../How-to-Fix-the-Transaction-failed-2999-error-in-FF-MAX/">
      <img src="../images/transaction-failed-2999-error-ffmax.webp" />
   </a>
   <a class="read" href="../How-to-Fix-the-Transaction-failed-2999-error-in-FF-MAX/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../5-largest-BGMI-Tournaments-to-Date/">
      <img src="../images/5-largest-tournament.webp" />
   </a>
   <a class="read" href="../5-largest-BGMI-Tournaments-to-Date/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../What-is-Honor-Score-in-Free-Fire-Max/">
      <img src="../images/What-is-Honor-Score-in-FreeFireMax.webp" />
   </a>
   <a class="read" href="../What-is-Honor-Score-in-Free-Fire-Max/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../Top-3-BR-Games-Comparable-to-BGMI/">
      <img src="../images/Top-3-BR-Games-Comparable-to-BGMI.webp" />
   </a>
   <a class="read" href="../Top-3-BR-Games-Comparable-to-BGMI/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../How-to-Reduce-Lag-in-FF-Max-after-OB-37-Update/">
      <img src="../images/How-to-Reduce-Lag-in-FF-Max-after-OB-37-Update.webp" />
   </a>
   <a class="read" href="../How-to-Reduce-Lag-in-FF-Max-after-OB-37-Update/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../How-to-acquire-FF-MAX-diamonds-for-S53-Elite-Pass/">
      <img src="../images/How-to-acquire-FF-MAX-diamonds-for-S53-Elite-Pass.webp" />
   </a>
   <a class="read" href="../How-to-acquire-FF-MAX-diamonds-for-S53-Elite-Pass/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../The-Top-5-Evo-skins-for-Free-Fire-MAX/">
      <img src="../images/The-Top-5-Evo-skins-for-Free-Fire-MAX.webp" />
   </a>
   <a class="read" href="../The-Top-5-Evo-skins-for-Free-Fire-MAX/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../How-to-submit-a-ticket-for-airdrop-issue-in-FF/">
      <img src="../images/How-to-submit-a-ticket-for-airdrop-issue-in-FF.webp" />
   </a>
   <a class="read" href="../How-to-submit-a-ticket-for-airdrop-issue-in-FF/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../Best-New-State-Mobile-Sensitivity-Adjustment-for-Max-Kill/">
      <img src="../images/Best-New-State-Mobile-Sensitivity-Adjustment-for-Max-Kill.webp" />
   </a>
   <a class="read" href="../Best-New-State-Mobile-Sensitivity-Adjustment-for-Max-Kill/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
<div class="slide_item">
<div class="slide_title">
   <a href="../3-Reasons-Why-Fan-Engagement-is-Necessary/">
      <img src="../images/3-Reasons-Why-Fan-Engagement-is-Necessary.webp" />
   </a>
   <a class="read" href="../3-Reasons-Why-Fan-Engagement-is-Necessary/">
      READ MORE <i class="fa-solid fa-arrow-right arr"></i>
   </a>
</div>
</div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../Top-5-Strategic-Games-in-India/">
            <img src="../images/Top-5-Strategic-Games-in-India.webp" />
         </a>
         <a class="read" href="../Top-5-Strategic-Games-in-India/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../7-Lesser-Known-Facts-About-Virat-Kohli/">
            <img src="../images/7-Lesser-Known-Facts-About-Virat-Kohli.webp" />
         </a>
         <a class="read" href="../7-Lesser-Known-Facts-About-Virat-Kohli/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../5-Differences-between-BGMI-&-New-State-Mobile/">
            <img
               src="../images/5-Differences-between-BGMI-and-New-State-Mobile.webp"
            />
         </a>
         <a class="read" href="../5-Differences-between-BGMI-&-New-State-Mobile/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../6-Players-to-Watch-in-Today’s-Asia-Cup-Final/">
            <img
               src="../images/6-Players-to-Watch-in-Todays-Asia-Cup-Final.webp"
            />
         </a>
         <a class="read" href="../6-Players-to-Watch-in-Today’s-Asia-Cup-Final/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../Pak-Vs-SL-Asia-Cup-Match-Semi-Finale/">
            <img
               src="../images/One-Last-Tussle-Before-the-Finals-Pak-Vs-Sl.webp"
            />
         </a>
         <a class="read" href="../Pak-Vs-SL-Asia-Cup-Match-Semi-Finale/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../5-Players-to-Watch-in-Ind-Vs-Afg-Match/">
            <img
               src="../images/5-Players-to-Watch-in-India-Vs-Afghanistan-Match.webp"
            />
         </a>
         <a class="read" href="../5-Players-to-Watch-in-Ind-Vs-Afg-Match/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../5-Players-to-Look-Out-for-in-Pak-Vs-Afg-Match/">
            <img
               src="../images/5-Key-Players-to-Look-Out-for-in-Pakistan-Vs-Afghanistan-Asia-Cup-Match.webp"
            />
         </a>
         <a class="read" href="../5-Players-to-Look-Out-for-in-Pak-Vs-Afg-Match/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../5-Players-to-Watch-in-Ind-Vs-SL-Match/">
            <img
               src="../images/5-Players-to-Watch-in-Todays-Match-India-Vs-Sri-Lanka.webp"
            />
         </a>
         <a class="read" href="../5-Players-to-Watch-in-Ind-Vs-SL-Match/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../5-Players-to-Look-Out-for-in-PAK-vs-HK-Match/">
            <img
               src="../images/5-Players-You-Should-Look-Out-for-in-Pakistan-vs-Hong-Kong-Match-1.webp"
            />
         </a>
         <a class="read" href="../5-Players-to-Look-Out-for-in-PAK-vs-HK-Match/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../What-Beginner-Got-Wrong-About-Free-Fire/">
            <img
               src="../images/What-Beginner-Got-Wrong-About-Free-Fire-Game-Play.webp"
            />
         </a>
         <a class="read" href="../What-Beginner-Got-Wrong-About-Free-Fire/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../Download-and-Install-PUBG-Mobile-Latest-Version/">
            <img
               src="../images/How-to-Download-the-Latest-PUBG-Mobile-Lite.webp"
            />
         </a>
         <a
            class="read"
            href="../Download-and-Install-PUBG-Mobile-Latest-Version/"
         >
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../PUBG-Mobile-Lite-vs-Free-Fire:-Here’s-all-you-need-to-know/">
            <img
               src="../images/PUBG-Mobile-Lite-vs-Free-Fire-Heres-all-you-need-to-know.webp"
            />
         </a>
         <a
            class="read"
            href="../PUBG-Mobile-Lite-vs-Free-Fire:-Here’s-all-you-need-to-know/"
         >
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../How-to-lower-the-cost-of-diamonds-in-Free-Fire-MAX/">
            <img
               src="../images/How-to-lower-the-cost-of-diamonds-in-Free-Fire-MAX.webp"
            />
         </a>
         <a
            class="read"
            href="../How-to-lower-the-cost-of-diamonds-in-Free-Fire-MAX/"
         >
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../Free-Fire-MAX-OB35-Update-for-iOS-and-Android/">
            <img
               src="../images/How-to-Download-Free-Fire-Max-on-Android-PC-and-Laptop.webp"
            />
         </a>
         <a class="read" href="../Free-Fire-MAX-OB35-Update-for-iOS-and-Android/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
   <div class="slide_item">
      <div class="slide_title">
         <a href="../How-to-Download-PUBG-New-State-Mobile/">
            <img
               src="../images/How-to-Download-PUBG-New-State-on-Android-iOS-PC.webp"
            />
         </a>
         <a class="read" href="../How-to-Download-PUBG-New-State-Mobile/">
            READ MORE <i class="fa-solid fa-arrow-right arr"></i>
         </a>
      </div>
   </div>
</div>`;
// const slideBlog = document.getElementsByClassName(".slide_title");
// console.log(slideBlog);
