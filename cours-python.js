// Cours de Python : 12 chapitres de 3 exercices, avec indices, solutions et tests automatiques
window.CoursPython = (() => {
    const py = String.raw;
    const t = (input, output) => ({ input, output });
    const ex = (title, task, hint, solution, explain, tests) => ({ title, task, hint, solution, explain, tests });
    const table = (n) => Array.from({ length: 10 }, (_, i) => `${n} x ${i + 1} = ${n * (i + 1)}`).join("\n");

    const CHAPTERS = [
        {
            title: "1. Premiers pas",
            lesson: py`print affiche du texte. Pas de point-virgule, une instruction par ligne.

Une variable se crée en lui donnant une valeur :
age = 20

Une f-string insère des valeurs dans un texte :
print(f"J'ai {age} ans")`,
            exercises: [
                ex("Bonjour", "Affiche exactement : Bonjour le monde !",
                    "Mets le texte entre guillemets dans print().",
                    py`print("Bonjour le monde !")`,
                    "print écrit le texte puis passe à la ligne.",
                    [t("", "Bonjour le monde !")]),
                ex("Trois lignes", "Affiche les trois mots Python, est et amusant, chacun sur sa propre ligne.",
                    "Un print par ligne.",
                    py`print("Python")
print("est")
print("amusant")`,
                    "Chaque appel à print termine la ligne.",
                    [t("", "Python\nest\namusant")]),
                ex("Le total", "Crée prix = 6 et quantite = 7, puis affiche : Total : 42 (le résultat doit être calculé).",
                    "Utilise une f-string avec {prix * quantite}.",
                    py`prix = 6
quantite = 7
print(f"Total : {prix * quantite}")`,
                    "Entre accolades on peut écrire un calcul.",
                    [t("", "Total : 42")])
            ]
        },
        {
            title: "2. Lire des valeurs",
            lesson: py`input() lit une ligne tapée par l'utilisateur. Le résultat est toujours du texte.

nom = input()
n = int(input())       # entier
x = float(input())     # nombre à virgule

N'écris pas de message dans input() pour ces exercices :
le correcteur compare exactement la sortie.`,
            exercises: [
                ex("Le double", "Lis un entier et affiche son double.",
                    "Convertis avec int(input()).",
                    py`n = int(input())
print(n * 2)`,
                    "Sans int(), \"21\" * 2 donnerait 2121.",
                    [t("21", "42"), t("-5", "-10")]),
                ex("La somme", "Lis deux entiers, un par ligne, et affiche leur somme.",
                    "Appelle input() deux fois.",
                    py`a = int(input())
b = int(input())
print(a + b)`,
                    "Chaque input() consomme une ligne.",
                    [t("3\n4", "7"), t("100\n-40", "60")]),
                ex("Le rectangle", "Lis la largeur puis la hauteur (une par ligne). Affiche sur deux lignes :\nAire : ...\nPerimetre : ...",
                    "Aire = l * h, périmètre = 2 * (l + h).",
                    py`l = int(input())
h = int(input())
print(f"Aire : {l * h}")
print(f"Perimetre : {2 * (l + h)}")`,
                    "Les parenthèses font calculer l + h en premier.",
                    [t("3\n4", "Aire : 12\nPerimetre : 14"), t("10\n1", "Aire : 10\nPerimetre : 22")])
            ]
        },
        {
            title: "3. Calculs",
            lesson: py`/  division à virgule : 7 / 2 vaut 3.5
// division entière : 7 // 2 vaut 3
%  reste : 7 % 2 vaut 1
** puissance : 2 ** 3 vaut 8

Plusieurs nombres sur une ligne :
a, b = map(int, input().split())

2 décimales : print(f"{x:.2f}")`,
            exercises: [
                ex("La moyenne", "Lis trois entiers sur une ligne et affiche leur moyenne avec 2 décimales.",
                    "a, b, c = map(int, input().split())",
                    py`a, b, c = map(int, input().split())
print(f"{(a + b + c) / 3:.2f}")`,
                    "split() découpe la ligne, map convertit chaque morceau.",
                    [t("4 5 6", "5.00"), t("1 2 2", "1.67")]),
                ex("Heures et minutes", "Lis un nombre de secondes et affiche-le au format : 1 h 1 min 1 s",
                    "Utilise // 3600, puis % 3600 // 60, puis % 60.",
                    py`s = int(input())
print(f"{s // 3600} h {s % 3600 // 60} min {s % 60} s")`,
                    "La division entière donne les unités complètes, le modulo le reste.",
                    [t("3661", "1 h 1 min 1 s"), t("59", "0 h 0 min 59 s")]),
                ex("Celsius vers Fahrenheit", "Lis une température en Celsius et affiche-la en Fahrenheit avec 1 décimale. F = C × 9 / 5 + 32",
                    "float(input()) puis :.1f",
                    py`c = float(input())
print(f"{c * 9 / 5 + 32:.1f}")`,
                    ":.1f arrondit l'affichage à une décimale.",
                    [t("100", "212.0"), t("-40", "-40.0"), t("36.6", "97.9")])
            ]
        },
        {
            title: "4. Conditions",
            lesson: py`if note >= 4:
    print("réussi")
elif note >= 3.5:
    print("presque")
else:
    print("raté")

Le deux-points et l'indentation (4 espaces) sont obligatoires.
Comparaisons : ==  !=  <  >  <=  >=
Combinaisons : and, or, not`,
            exercises: [
                ex("Pair ou impair", "Lis un entier et affiche pair ou impair.",
                    "Teste n % 2 == 0.",
                    py`n = int(input())
if n % 2 == 0:
    print("pair")
else:
    print("impair")`,
                    "Le reste de la division par 2 vaut 0 pour un nombre pair.",
                    [t("4", "pair"), t("7", "impair"), t("-3", "impair")]),
                ex("Le plus grand", "Lis trois entiers sur une ligne et affiche le plus grand, avec des if (sans max).",
                    "Garde le maximum dans une variable.",
                    py`a, b, c = map(int, input().split())
grand = a
if b > grand:
    grand = b
if c > grand:
    grand = c
print(grand)`,
                    "En pratique max(a, b, c) fait la même chose.",
                    [t("1 2 3", "3"), t("9 2 3", "9"), t("-5 -2 -9", "-2")]),
                ex("Année bissextile", "Lis une année et affiche bissextile ou normale. Bissextile : divisible par 4 mais pas par 100, ou divisible par 400.",
                    "Combine avec and et or.",
                    py`a = int(input())
if (a % 4 == 0 and a % 100 != 0) or a % 400 == 0:
    print("bissextile")
else:
    print("normale")`,
                    "Les parenthèses regroupent la première règle.",
                    [t("2024", "bissextile"), t("1900", "normale"), t("2000", "bissextile")])
            ]
        },
        {
            title: "5. Boucle for",
            lesson: py`for i in range(5):        # 0, 1, 2, 3, 4
    print(i)

range(1, 6)     # de 1 à 5 : la fin est exclue
range(10, 0, -1)  # compte à rebours`,
            exercises: [
                ex("Compter", "Lis n et affiche les nombres de 1 à n, un par ligne.",
                    "range(1, n + 1)",
                    py`n = int(input())
for i in range(1, n + 1):
    print(i)`,
                    "On ajoute 1 car la borne de fin est exclue.",
                    [t("5", "1\n2\n3\n4\n5"), t("1", "1")]),
                ex("Somme de 1 à n", "Lis n et affiche 1 + 2 + ... + n.",
                    "Une variable somme = 0 avant la boucle.",
                    py`n = int(input())
somme = 0
for i in range(1, n + 1):
    somme += i
print(somme)`,
                    "sum(range(1, n + 1)) fait la même chose en une ligne.",
                    [t("4", "10"), t("100", "5050"), t("0", "0")]),
                ex("Table de multiplication", "Lis n et affiche sa table de 1 à 10, sous la forme : 7 x 1 = 7",
                    "f\"{n} x {i} = {n * i}\"",
                    py`n = int(input())
for i in range(1, 11):
    print(f"{n} x {i} = {n * i}")`,
                    "La f-string évalue chaque accolade à chaque tour.",
                    [t("7", table(7)), t("3", table(3))])
            ]
        },
        {
            title: "6. Boucle while",
            lesson: py`while répète tant que la condition est vraie :

while n > 0:
    n //= 10

break sort de la boucle.
Vérifie que la condition finit par devenir fausse.`,
            exercises: [
                ex("Somme des chiffres", "Lis un entier positif et affiche la somme de ses chiffres.",
                    "n % 10 donne le dernier chiffre, n // 10 l'enlève.",
                    py`n = int(input())
somme = 0
while n > 0:
    somme += n % 10
    n //= 10
print(somme)`,
                    "On prend un chiffre puis on raccourcit le nombre.",
                    [t("1234", "10"), t("9009", "18"), t("0", "0")]),
                ex("Jusqu'à zéro", "Lis des entiers (un par ligne) jusqu'à lire 0, puis affiche leur somme.",
                    "while True avec break quand n vaut 0.",
                    py`somme = 0
while True:
    n = int(input())
    if n == 0:
        break
    somme += n
print(somme)`,
                    "break arrête la boucle dès que 0 est lu.",
                    [t("5\n3\n2\n0", "10"), t("0", "0"), t("-4\n10\n0", "6")]),
                ex("PGCD", "Lis deux entiers positifs sur une ligne et affiche leur plus grand diviseur commun.",
                    "Euclide : a, b = b, a % b tant que b != 0.",
                    py`a, b = map(int, input().split())
while b != 0:
    a, b = b, a % b
print(a)`,
                    "Python permet de modifier deux variables en une fois.",
                    [t("48 18", "6"), t("17 5", "1"), t("100 250", "50")])
            ]
        },
        {
            title: "7. Fonctions",
            lesson: py`def carre(x):
    return x * x

print(carre(4))

def définit la fonction, return renvoie le résultat.
Une fonction doit être définie avant d'être appelée.`,
            exercises: [
                ex("Fonction carré", "Écris une fonction carre, lis un entier et affiche son carré.",
                    "def carre(x): return ...",
                    py`def carre(x):
    return x * x

print(carre(int(input())))`,
                    "La valeur renvoyée est directement affichée.",
                    [t("5", "25"), t("-8", "64")]),
                ex("Factorielle", "Écris une fonction factorielle, lis n et affiche n!.",
                    "Multiplie de 2 à n.",
                    py`def factorielle(n):
    resultat = 1
    for i in range(2, n + 1):
        resultat *= i
    return resultat

print(factorielle(int(input())))`,
                    "Pour 0 et 1 la boucle ne tourne pas.",
                    [t("5", "120"), t("0", "1"), t("15", "1307674368000")]),
                ex("Nombre premier", "Lis un entier et affiche premier ou non premier.",
                    "Cherche un diviseur tant que i * i <= n.",
                    py`def est_premier(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True

print("premier" if est_premier(int(input())) else "non premier")`,
                    "On peut s'arrêter à la racine carrée de n.",
                    [t("7", "premier"), t("1", "non premier"), t("49", "non premier"), t("2", "premier")])
            ]
        },
        {
            title: "8. Listes",
            lesson: py`notes = [4, 5, 6]
notes[0]        # premier élément
notes[-1]       # dernier élément
notes.append(3)
len(notes), sum(notes), max(notes)

Lire une liste sur une ligne :
nombres = list(map(int, input().split()))

Afficher avec des espaces : print(*nombres)`,
            exercises: [
                ex("À l'envers", "Lis des entiers sur une ligne et affiche-les dans l'ordre inverse, séparés par des espaces.",
                    "nombres[::-1]",
                    py`nombres = list(map(int, input().split()))
print(*nombres[::-1])`,
                    "[::-1] parcourt la liste à l'envers, * sépare les éléments.",
                    [t("1 2 3", "3 2 1"), t("9", "9")]),
                ex("Maximum et position", "Lis des entiers sur une ligne. Affiche le maximum puis sa première position (à partir de 1).",
                    "max() puis la méthode index().",
                    py`nombres = list(map(int, input().split()))
grand = max(nombres)
print(grand, nombres.index(grand) + 1)`,
                    "index renvoie la première position, comptée depuis 0.",
                    [t("3 9 2 9", "9 2"), t("-5 -1 -7", "-1 2")]),
                ex("Au-dessus de la moyenne", "Lis des entiers sur une ligne et affiche combien sont strictement supérieurs à la moyenne.",
                    "Calcule la moyenne avec sum et len.",
                    py`nombres = list(map(int, input().split()))
moyenne = sum(nombres) / len(nombres)
compte = 0
for n in nombres:
    if n > moyenne:
        compte += 1
print(compte)`,
                    "for parcourt directement les valeurs de la liste.",
                    [t("1 2 3 4", "2"), t("5 5 5", "0"), t("1 1 2", "1")])
            ]
        },
        {
            title: "9. Chaînes de caractères",
            lesson: py`mot = "bonjour"
len(mot)       # 7
mot[0]         # 'b'
mot.upper()    # 'BONJOUR'
mot[::-1]      # 'ruojnob'

for lettre in mot:
    ...

"a" in mot     # vrai ou faux`,
            exercises: [
                ex("Longueur", "Lis un mot et affiche sa longueur, sans utiliser len.",
                    "Compte les caractères dans une boucle for.",
                    py`mot = input()
n = 0
for lettre in mot:
    n += 1
print(n)`,
                    "len(mot) donne le même résultat.",
                    [t("bonjour", "7"), t("a", "1")]),
                ex("Les voyelles", "Lis un mot en minuscules et affiche le nombre de voyelles (a, e, i, o, u, y).",
                    "if lettre in \"aeiouy\"",
                    py`mot = input()
total = 0
for lettre in mot:
    if lettre in "aeiouy":
        total += 1
print(total)`,
                    "in teste la présence d'un caractère dans une chaîne.",
                    [t("bonjour", "3"), t("xyz", "1"), t("brr", "0")]),
                ex("Palindrome", "Lis un mot et affiche oui s'il se lit pareil à l'envers, sinon non.",
                    "Compare mot et mot[::-1].",
                    py`mot = input()
print("oui" if mot == mot[::-1] else "non")`,
                    "L'expression conditionnelle choisit le texte à afficher.",
                    [t("kayak", "oui"), t("maison", "non")])
            ]
        },
        {
            title: "10. Dictionnaires",
            lesson: py`Un dictionnaire associe des clés à des valeurs :

ages = {"Lea": 20}
ages["Max"] = 35
ages["Lea"]                 # 20
ages.get("Zoe", "inconnu")  # valeur par défaut

for cle, valeur in ages.items():
    print(cle, valeur)

Les clés restent dans l'ordre d'insertion.`,
            exercises: [
                ex("Compter les mots", "Lis une ligne de mots. Pour chaque mot différent, dans l'ordre d'apparition, affiche : mot : nombre",
                    "compte[mot] = compte.get(mot, 0) + 1",
                    py`compte = {}
for mot in input().split():
    compte[mot] = compte.get(mot, 0) + 1
for mot, n in compte.items():
    print(f"{mot} : {n}")`,
                    "get renvoie 0 la première fois qu'un mot apparaît.",
                    [t("le chat le chien", "le : 2\nchat : 1\nchien : 1"), t("a a a", "a : 3")]),
                ex("Annuaire", "Lis n, puis n lignes « prénom âge », puis un prénom à chercher. Affiche son âge ou inconnu.",
                    "Remplis un dictionnaire puis utilise get.",
                    py`ages = {}
for _ in range(int(input())):
    nom, age = input().split()
    ages[nom] = age
print(ages.get(input(), "inconnu"))`,
                    "La variable _ indique qu'on ne se sert pas du compteur.",
                    [t("2\nLea 20\nMax 35\nMax", "35"), t("1\nAna 5\nBob", "inconnu")]),
                ex("Lettre la plus fréquente", "Lis un mot et affiche la lettre la plus fréquente (en cas d'égalité, celle apparue en premier).",
                    "max(compte, key=compte.get)",
                    py`compte = {}
for lettre in input():
    compte[lettre] = compte.get(lettre, 0) + 1
print(max(compte, key=compte.get))`,
                    "key indique à max de comparer les nombres d'apparitions.",
                    [t("banane", "a"), t("abab", "a"), t("zoo", "o")])
            ]
        },
        {
            title: "11. Compréhensions et tri",
            lesson: py`Une compréhension construit une liste en une ligne :

carres = [i * i for i in range(5)]
pairs = [n for n in nombres if n % 2 == 0]

sorted(liste) renvoie une liste triée.
sorted(mots, key=len) trie selon la longueur.
Un tuple permet deux critères : key=lambda m: (len(m), m)`,
            exercises: [
                ex("Liste de carrés", "Lis n et affiche la liste des carrés de 1 à n, sous la forme [1, 4, 9]",
                    "print d'une liste affiche déjà les crochets.",
                    py`n = int(input())
print([i * i for i in range(1, n + 1)])`,
                    "La compréhension remplace une boucle avec append.",
                    [t("3", "[1, 4, 9]"), t("5", "[1, 4, 9, 16, 25]")]),
                ex("Garder les pairs", "Lis des entiers sur une ligne et affiche seulement les pairs, séparés par des espaces.",
                    "Ajoute un if dans la compréhension.",
                    py`nombres = map(int, input().split())
print(*[n for n in nombres if n % 2 == 0])`,
                    "Seuls les éléments qui remplissent la condition sont gardés.",
                    [t("1 2 3 4 6", "2 4 6"), t("8 7", "8")]),
                ex("Trier les prénoms", "Lis des prénoms sur une ligne. Affiche-les du plus court au plus long, et par ordre alphabétique à longueur égale.",
                    "sorted avec une clé (len(p), p).",
                    py`prenoms = input().split()
print(*sorted(prenoms, key=lambda p: (len(p), p)))`,
                    "Les tuples se comparent élément par élément.",
                    [t("Zoe Alexandre Max Lea", "Lea Max Zoe Alexandre"), t("Bob Al", "Al Bob")])
            ]
        },
        {
            title: "12. Récursivité et classes",
            lesson: py`Une fonction récursive s'appelle elle-même et possède un cas d'arrêt.

Une classe regroupe des données et des méthodes :

class Chien:
    def __init__(self, nom):
        self.nom = nom

    def aboyer(self):
        print(f"{self.nom} : ouaf")

Chien("Rex").aboyer()`,
            exercises: [
                ex("Fibonacci", "Lis n (0 à 25) et affiche le terme n de Fibonacci (0, 1, 1, 2, 3, 5...) avec une fonction récursive.",
                    "Cas d'arrêt : n < 2 renvoie n.",
                    py`def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(int(input())))`,
                    "Chaque appel se décompose en deux appels plus petits.",
                    [t("0", "0"), t("7", "13"), t("20", "6765")]),
                ex("Classe Rectangle", "Crée une classe Rectangle avec une méthode aire. Lis la largeur et la hauteur sur une ligne et affiche l'aire.",
                    "__init__ enregistre les deux valeurs dans self.",
                    py`class Rectangle:
    def __init__(self, largeur, hauteur):
        self.largeur = largeur
        self.hauteur = hauteur

    def aire(self):
        return self.largeur * self.hauteur

l, h = map(int, input().split())
print(Rectangle(l, h).aire())`,
                    "self désigne l'objet sur lequel la méthode est appelée.",
                    [t("3 4", "12"), t("7 1", "7")]),
                ex("Compte bancaire", "Lis n, puis n opérations « depot X » ou « retrait X ». Un retrait supérieur au solde est ignoré. Affiche le solde final (départ : 0), avec une classe Compte.",
                    "Deux méthodes : depot et retrait.",
                    py`class Compte:
    def __init__(self):
        self.solde = 0

    def depot(self, montant):
        self.solde += montant

    def retrait(self, montant):
        if montant <= self.solde:
            self.solde -= montant

compte = Compte()
for _ in range(int(input())):
    action, montant = input().split()
    if action == "depot":
        compte.depot(int(montant))
    else:
        compte.retrait(int(montant))
print(compte.solde)`,
                    "L'objet garde son solde d'une opération à l'autre.",
                    [t("3\ndepot 50\nretrait 20\nretrait 100", "30"), t("1\nretrait 5", "0")])
            ]
        }
    ];

    // Résumé des notions utiles, consultable pendant les exercices
    const REFERENCE = py`OPÉRATEURS
7 // 2 → 3      7 % 3 → 1      2 ** 4 → 16
1 < x < 3       and  or  not   x is None

CHAÎNES
f"Bonjour {nom}"        f"{x:.2f}"
s[0]  s[-1]  s[::-1]    len(s)
s.upper()  s.lower()  s.title()  s.split()
",".join(["a", "b"])    → "a,b"
print("a", end="")      sans retour à la ligne

LISTES
a.append(x)  a.pop()  a.extend(b)  a.copy()  del a[0]
a[0:3]  a[:2]  a[::2]   x in a
sum(a)  max(a)  min(a)  sorted(a, key=len)
for i, x in enumerate(a):
for x, y in zip(a, b):

TUPLES, DICTIONNAIRES, ENSEMBLES
t = (1, 2)              non modifiable
d.get(cle, defaut)      d.keys()  d.values()  d.items()
s = set()  s.add(1)     a | b   a & b   a - b

CONTRÔLE
if / elif / else
for i in range(debut, fin, pas):
while condition:        break  continue
match valeur:
    case 200: ...
    case _: ...         par défaut

FONCTIONS
def f(a, b=0, *args, **kwargs):
    return a, b
carre = lambda x: x ** 2

COMPRÉHENSIONS
[x * x for x in range(5) if x % 2 == 0]
{x: x ** 2 for x in range(3)}

CLASSES
class Chien(Animal):
    def __init__(self, nom):
        super().__init__()
        self.nom = nom
    def __str__(self):
        return self.nom

EXCEPTIONS
try:
    ...
except ValueError as e:
    ...
finally:
    ...

MODULES
import math             math.sqrt  math.pi  math.gcd  math.factorial
from functools import reduce, cache
from itertools import combinations, permutations, product`;

    return { CHAPTERS, REFERENCE };
})();
