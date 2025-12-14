let city = prompt("укажите город");

const arr = new Map([
  ['key1', 'дербент'],
  ['key2', 'избербаш'],
  ['key3', 'каспийск'],
  ['key4', 'буйнакск'],
  ['key5', 'хасавюрт'],
  ['key6', 'даг огни'],
  ['key7', 'кизляр'],
  ['key8', 'кизилюрт'],
  ['key9', 'южно-Сухокумск'],
  ['key10', 'махачкала']
]);

const numbers = ["солнечно", "дождь", "посмурно", "снег", "град"];

const randomIndex = Math.floor(Math.random() * numbers.length);
const randomNumber = numbers[randomIndex];
if (city=='дербент') {
    alert (randomNumber);
}else if (city=='избербаш') {
    alert (randomNumber)
}else if (city=='каспийск') {
    alert (randomNumber)
}else if (city=='буйнакск') {
    alert (randomNumber)
}else if (city=='хасавюрт') {
    alert (randomNumber)
}else if (city=='даг огни') {
    alert (randomNumber)
}else if (city=='кизляр') {
    alert (randomNumber)
}else if (city=='кизилюрт') {
    alert (randomNumber)
}else if (city=='южно-Сухокумск') {
    alert (randomNumber)
}else if (city=='махачкала') {
    alert (randomNumber)
}else {alert('такого города не сушествует')}