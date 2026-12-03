// let sor = prompt("'BU yoqda sizga nima bor? tez borib uxlang!' so'zini o'zgartirmoqchimisiz?")
// let fon = prompt("shu so'zni orqa foni qanday bo'lsin?")
// let size = prompt("shu so'zni o'lchami qanday px da bo'lsin?")
// let title = document.getElementById("title");
// console.log(document)
// title.textContent = sor
// title.style.backgroundColor = fon;
// title.style.fontSize = size;
// let btn = document.createElement("button");
// btn.textContent = "click"
// document.body.appendChild(btn)
// title.prepend(btn)
// title.className = "Name"
// title.appendChild(btn)
let el = prompt("Qanday html elemnt yaratmoqchisiz?");
let ele = document.createElement(el);
let text = prompt("Ichiga qanaqa text yozmoqchisiz?");
ele.textContent = text;
let fon = prompt("Oraq foni qanday rangda bo'lsin?");
ele.style.backgroundColor = fon;
let col =prompt("Textni rangi qanday bo'lsin?");
ele.style.color = col;
document.body.appendChild(ele)