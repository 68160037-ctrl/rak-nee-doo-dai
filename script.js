var movies = [
    { title: "แฟนฉัน", year: 2003, country: "ไทย", desc: "เพื่อนรักวัยเด็กที่โตมาด้วยกัน กับความรักแสนใสซื่อ" },
    { title: "รักแห่งสยาม", year: 2007, country: "ไทย", desc: "ความรักวัยรุ่นท่ามกลางครอบครัวที่กำลังแตกสลาย" },
    { title: "ATM เออรัก เออเร่อ", year: 2012, country: "ไทย", desc: "สองคนทำงานตึกเดียวกัน พบกันผ่านตู้ ATM" },
    { title: "Hello Stranger", year: 2010, country: "ไทย", desc: "คนแปลกหน้าสองคนที่ได้มาเที่ยวเกาหลีด้วยกัน" },
    { title: "คิดถึงวิทยา", year: 2014, country: "ไทย", desc: "ครูสองคนบนโรงเรียนลอยน้ำ กับเรื่องราวผ่านสมุดบันทึก" },
    { title: "A Moment to Remember", year: 2004, country: "เกาหลี", desc: "รักของคู่รักที่ฝ่ายหญิงเริ่มสูญเสียความทรงจำ" },
    { title: "Your Name", year: 2016, country: "ญี่ปุ่น", desc: "เด็กสองคนที่สลับร่างกัน แล้วตามหากันและกัน" },
    { title: "Titanic", year: 1997, country: "ตะวันตก", desc: "รักข้ามชนชั้นบนเรือหลวงลำใหญ่" },
    { title: "The Notebook", year: 2004, country: "ตะวันตก", desc: "รักที่เล่าย้อนผ่านสมุดบันทึกเก่า" },
    { title: "La La Land", year: 2016, country: "ตะวันตก", desc: "นักเปียโนกับนักแสดงสาวที่ไล่ตามความฝัน" },
    { title: "About Time", year: 2013, country: "ตะวันตก", desc: "ชายหนุ่มที่ย้อนเวลาได้ เพื่อตามหารักแท้" }
];

var currentCountry = "ทั้งหมด";
var list = document.getElementById("movie-list");

function render() {
    var keyword = document.getElementById("search").value.toLowerCase();
    var shown = movies.filter(function (m) {
        var okCountry = currentCountry === "ทั้งหมด" || m.country === currentCountry;
        var okSearch = m.title.toLowerCase().indexOf(keyword) !== -1;
        return okCountry && okSearch;
    });
    list.innerHTML = "";
    if (shown.length === 0) {
        list.textContent = "ไม่พบหนังที่ค้นหา";
        return;
    }
    shown.forEach(function (m) {
        var card = document.createElement("div");
        card.className = "card";
        card.innerHTML = "<h3>" + m.title + " (" + m.year + ")</h3>" +
                         "<span class='tag'>" + m.country + "</span>" +
                         "<p>" + m.desc + "</p>";
        list.appendChild(card);
    });
}

document.querySelectorAll("#filters button").forEach(function (btn) {
    btn.addEventListener("click", function () {
        currentCountry = btn.dataset.country;
        document.querySelectorAll("#filters button").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        render();
    });
});

document.getElementById("search").addEventListener("input", render);

document.getElementById("random-btn").addEventListener("click", function () {
    var m = movies[Math.floor(Math.random() * movies.length)];
    document.getElementById("random-result").textContent =
        "คืนนี้ลองดู: " + m.title + " (" + m.year + ") - " + m.desc;
});

var themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    themeBtn.textContent = document.body.classList.contains("dark") ? "โหมดสว่าง" : "โหมดมืด";
});

render();