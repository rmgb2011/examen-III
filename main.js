document.writeln("<h1>BUCLES EN JAVASCRIPT</h1>")
for (let i=1;i<=5;i++){
    document.writeln("Hola "+i+"<br>" )
}
document.writeln("<br>")
for (let i=1; i<=23;i++){
    document.writeln("Juan XXIII <br>")
}
document.writeln("<br>")
for (let i=2015;i<=2025;i=i+1){
    document.writeln("año "+i)
}
document.writeln("<br>")
for (let i=0;i<=100;i=i+2){
    document.writeln(i)
}
document.writeln("<br>")
document.writeln("<br> CUENTA REGRESIVA <br>")
for (let i=5;i>=0;i=i-1){
 document.writeln(i)
}
document.writeln("<br>")
document.writeln("NUMEROS PARES O IMPARES")
for (let i=1;i<=50;i=i+1){
    if(i%2==0){
       document.writeln(i+" PAR<br>")
    }else{ 
document.writeln(i+" IMPAR<br>")
    }
}
document.writeln("<br>")
document.writeln("<br>20 PRIMEROS MULTIPLOS<br>")
let numero = parseInt(prompt("Ingresa un numero: "))
for (let i=0;i<=20;i++){
    document.writeln(i*numero)
}
document.writeln("<br><br>MULTIPLOS ENTRE LIMITES<br>")
let inferior = parseInt(prompt("Ingresa el limite inferior"))
let superior = parseInt(prompt("Ingresa el limite superior"))
let number = parseInt(prompt("Ingresa el numero para sacar los multiplos"))

document.writeln("Limite inferior: "+inferior+"<br>")
document.writeln("Limite superior: "+superior+"<br>")
document.writeln("Vamos a elegir los multiplos de "+number+"<br>")

for (let i=inferior;i<=superior;i=i+1){
    if (i%number==0)
    document.writeln(i)
}
