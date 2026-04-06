Masala: "Reversed Strings" (Matnni teskari qilish)
Shart:
Sizga bitta matn beriladi. Siz o'sha matnni teskari tartibda yozib qaytarishingiz kerak.

Masalan:
'world'  =>  'dlrow'
'word'   =>  'drow'

JavaScript-da matnni to'g'ridan-to'g'ri teskari qiladigan bitta tayyor funksiya yo'q. Shuning uchun biz 3 ta metodni zanjir qilib ishlatamiz:
  function solution(str) {
   1. Matnni har bir harf bo'yicha massivga ajratamiz
   "hello" -> ["h", "e", "l", "l", "o"]
  let splitString = str.split("");

   2. Massiv elementlarini teskari tartibga keltiramiz
   ["h", "e", "l", "l", "o"] -> ["o", "l", "l", "e", "h"]
  let reverseArray = splitString.reverse();

   3. Massivni qaytadan bitta matn qilib birlashtiramiz
   ["o", "l", "l", "e", "h"] -> "olleh"
  let joinArray = reverseArray.join("");

  return joinArray;
}
  
