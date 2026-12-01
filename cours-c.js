// Cours de C : des bases du binaire jusqu'aux travaux pratiques (alarme, file de mesures)
window.CoursC = (() => {
    const c = String.raw;
    const t = (input, output, code = 0) => ({ input, output, code });
    // Programme avec arguments de la ligne de commande
    const a = (args, output, code = 0) => ({ args, input: "", output, code });

    // Écrire un programme
    const ex = (title, task, hint, solution, explain, tests) => ({ title, task, hint, solution, explain, tests });
    // Corriger un programme fourni
    const bug = (title, task, hint, starter, solution, explain, tests) => ({ title, task, hint, starter, solution, explain, tests });
    // Répondre à une question ; « program » permet de vérifier la réponse à l'exécution
    const quiz = (title, task, hint, answer, explain, options = {}) => ({ kind: "quiz", title, task, hint, answer, explain, ...options });
    const inMain = (body) => `#include <stdio.h>\n\nint main(void) {\n${body}\n    return 0;\n}`;

    const MEASURES = c`id,value,type
1,21.5,0
2,55.2,1
3,1013.0,2
4,22.3,0`;

    // Le compilateur en ligne ne reçoit pas de fichier : le programme le crée lui-même
    const CREATE_CSV = c`// Fourni : crée mesures.csv (à ne pas modifier)
static void createCsv(void) {
    FILE* f = fopen("mesures.csv", "w");
    fputs("id,value,type\n1,21.5,0\n2,55.2,1\n3,1013.0,2\n4,22.3,0\n", f);
    fclose(f);
}`;

    const CHAPTERS = [
        {
            title: "1. Binaire et hexadécimal (Ex010, Ex020)",
            lesson: c`Avec n bits on code 2^n valeurs : de 0 à 2^n - 1.
1 ko = 2^10 = 1024 octets, 1 Mo = 2^20, 1 Go = 2^30. 1 octet = 8 bits.

Poids des 8 bits : 128 64 32 16 8 4 2 1
0010 1101 = 32 + 8 + 4 + 1 = 45

Hexadécimal : un chiffre = 4 bits. A=10 B=11 C=12 D=13 E=14 F=15
1010 1011 = 0xAB = 10*16 + 11 = 171

Complément à 2 (signé, 8 bits : -128 à 127) : le bit 7 pèse -128.
Pour obtenir -x : inverser les bits de x puis ajouter 1.

Capacité d'une mémoire : 2^(bits d'adresse) cases x taille d'une case.`,
            exercises: [
                quiz("Combien de valeurs", "Combien de valeurs différentes peut-on représenter avec 12 bits ?",
                    "2 puissance le nombre de bits.", "4096", "2^12 = 4096, de 0 à 4095."),
                quiz("Binaire vers décimal", "Donne la valeur décimale non signée de 0101 1101.",
                    "Additionne les poids des bits à 1.", "93", "64 + 16 + 8 + 4 + 1 = 93."),
                quiz("Décimal vers hexa", "Écris 200 en hexadécimal.",
                    "200 = 12 * 16 + 8", "C8", "12 s'écrit C, donc 0xC8.", { prefix: "0x" }),
                quiz("Complément à 2", "Écris -37 en binaire sur 8 bits (complément à 2).",
                    "Écris 37, inverse les bits, ajoute 1.", "11011011", "37 = 0010 0101, inversé 1101 1010, plus 1 : 1101 1011.", { compact: true }),
                quiz("Addition sur 8 bits", "On additionne 150 + 130 sur 8 bits non signés. Quelle valeur décimale reste-t-il ?",
                    "Le 9e bit est perdu : retire 256.", "24", "280 - 256 = 24 : c'est un débordement.",
                    { program: inMain(`    unsigned char r = 150 + 130;\n    printf("%d\\n", r);`) }),
                quiz("Capacité mémoire", "Une mémoire a un bus d'adresse de 20 bits et un bus de données de 16 bits. Quelle est sa capacité en Mo ?",
                    "Nombre de cases x octets par case.", "2", "2^20 cases de 2 octets = 2 Mo.")
            ]
        },
        {
            title: "2. Variables (Ex040)",
            lesson: c`Identificateur : lettres, chiffres et _, sans commencer par un chiffre,
pas de mot réservé (int, return...). Majuscules et minuscules sont différentes.
Évite les accents.

= copie la valeur de droite dans la variable de gauche.
Une variable non initialisée contient n'importe quoi : initialise toujours.

Échange de deux variables : il faut une variable temporaire.

double x; scanf("%lf", &x);  printf("%.2f", x);`,
            exercises: [
                quiz("Identificateurs", "Lesquels sont valides ? Réponds oui ou non, dans l'ordre :\n_total    3eme    nbPieces    prix-net    double    Double",
                    "Pas de chiffre au début, pas de signe moins, pas de mot réservé.", "oui non oui non non oui",
                    "Double est permis car la majuscule le différencie du mot réservé.", { anyCase: true }),
                quiz("Suivre les affectations", "Quelles sont les valeurs finales de a, b et c ?\n\nint a = 4, b = 9, c;\nc = a;\na = b - c;\nb = a * c;",
                    "Exécute ligne par ligne.", "5 20 4", "c = 4, puis a = 9 - 4 = 5, puis b = 5 * 4 = 20.",
                    { program: inMain(`    int a = 4, b = 9, c;\n    c = a;\n    a = b - c;\n    b = a * c;\n    printf("%d %d %d\\n", a, b, c);`) }),
                bug("Chasse aux erreurs", "Ce programme lit deux entiers et affiche leur somme au format « 3 + 4 = 7 ». Corrige toutes les erreurs.",
                    "Compile et traite la première erreur, puis recommence. Vérifie aussi les & de scanf.",
                    c`#include <std_io.h>

int Main(void)
{
    INT a, b, somme;
    scanf("%d", a);
    scanf("%d", &b);
    some = a + b;
    Printf("%d + %d = %d\n", a, b, somme)
    retturn 0;
}`,
                    c`#include <stdio.h>

int main(void)
{
    int a, b, somme;
    scanf("%d", &a);
    scanf("%d", &b);
    somme = a + b;
    printf("%d + %d = %d\n", a, b, somme);
    return 0;
}`,
                    "stdio.h, main en minuscules, int, &a, somme, printf, point-virgule et return.",
                    [t("3 4", "3 + 4 = 7"), t("-2 10", "-2 + 10 = 8")]),
                ex("La loi d'Ohm", "Lis une tension puis une résistance (réels). Affiche le courant avec 2 décimales. Si la résistance est nulle, affiche : erreur et retourne 1.",
                    "I = U / R. Teste R avant de diviser.",
                    c`#include <stdio.h>

int main(void) {
    double tension = 0.0, resistance = 0.0;
    scanf("%lf %lf", &tension, &resistance);
    if (resistance == 0.0) {
        printf("erreur\n");
        return 1;
    }
    printf("%.2f\n", tension / resistance);
    return 0;
}`,
                    "On teste le cas impossible en premier et on quitte avec un code d'erreur.",
                    [t("12 4", "3.00"), t("5 2", "2.50"), t("5 0", "erreur", 1)])
            ]
        },
        {
            title: "3. Types et expressions (Ex041)",
            lesson: c`char 8 bits, short 16 bits, int 32 bits. unsigned : pas de négatif.
float et double : nombres à virgule (préfère double).

Constantes : 12 (int), 12u, 12L, 12.0 (double), 12.0f (float),
0x1F (hexa), 017 (octal : commence par 0).

Entre entiers, / tronque vers zéro et % donne le reste,
du signe du premier nombre : -7 % 3 vaut -1.
* / % passent avant + -, de gauche à droite.

Débordement : la valeur « fait le tour » (unsigned).`,
            exercises: [
                quiz("Expressions entières", "Donne les valeurs, dans l'ordre :\n17 + 9 / 4\n17 % 5 * 3\n-17 % 5\n40 / (7 / 2)",
                    "La division entière tronque.", "19 6 -2 13", "9/4 = 2 ; 17%5 = 2 puis x3 ; reste négatif ; 7/2 = 3 et 40/3 = 13.",
                    { program: inMain(`    printf("%d %d %d %d\\n", 17 + 9 / 4, 17 % 5 * 3, -17 % 5, 40 / (7 / 2));`) }),
                quiz("Constante octale", "Qu'affiche ce code ?\n\nprintf(\"%d %d\", 010 + 1, 0x10 + 1);",
                    "010 commence par 0, 0x10 par 0x.", "9 17", "010 est octal (8), 0x10 hexadécimal (16).",
                    { program: inMain(`    printf("%d %d\\n", 010 + 1, 0x10 + 1);`) }),
                quiz("Débordement", "Quelle est la valeur de j ?\n\nunsigned short j = 1024 * 70;",
                    "Un unsigned short va jusqu'à 65535 : retire 65536.", "6144", "71680 - 65536 = 6144.",
                    { program: inMain(`    unsigned short j = (unsigned short)(1024 * 70);\n    printf("%d\\n", j);`) }),
                ex("Le secteur du disque", "Un disque a 8 secteurs égaux numérotés de 0 à 7. Lis un angle entier positif (il peut dépasser 360) et affiche le numéro du secteur.",
                    "Ramène d'abord l'angle entre 0 et 359 avec %.",
                    c`#include <stdio.h>

int main(void) {
    const int DEGRES_PAR_SECTEUR = 45;
    unsigned int angle = 0;
    scanf("%u", &angle);
    printf("%u\n", angle % 360 / DEGRES_PAR_SECTEUR);
    return 0;
}`,
                    "Le modulo enlève les tours complets, la division entière trouve le secteur.",
                    [t("0", "0"), t("44", "0"), t("45", "1"), t("359", "7"), t("405", "1")])
            ]
        },
        {
            title: "4. Conversions (Ex042)",
            lesson: c`Dans un calcul mixte, le type le plus « petit » est promu :
char, short -> int -> float -> double.
int / int reste entier, même si on le range ensuite dans un float.

Cast explicite : (double)somme / n
Le cast s'applique à ce qui le suit immédiatement : (int)0.5 * 10 vaut 0.

Affecter un réel à un entier coupe la partie décimale.
Pour arrondir un positif : (int)(x + 0.5)`,
            exercises: [
                quiz("Expressions mixtes", "int n = 9, p = 4;\nDonne les valeurs avec 2 décimales :\nn / p\n(double)n / p\n(int)0.9 * n\n(n + 1.0) / p",
                    "Regarde les types de chaque opération.", "2.00 2.25 0.00 2.50", "Seules les opérations avec un double donnent des décimales.",
                    { program: inMain(`    int n = 9, p = 4;\n    printf("%.2f %.2f %.2f %.2f\\n", (double)(n / p), (double)n / p, (double)((int)0.9 * n), (n + 1.0) / p);`) }),
                quiz("Affectations", "Que valent x (1 décimale) et n ?\n\nint p = 4, n;\nfloat x;\nx = 15 / p;\nn = x + 0.7;",
                    "15 / p est calculé entre entiers.", "3.0 3", "15/4 = 3, puis 3.7 est tronqué à 3.",
                    { program: inMain(`    int p = 4, n;\n    float x;\n    x = 15 / p;\n    n = x + 0.7;\n    printf("%.1f %d\\n", x, n);`) }),
                bug("Le pourcentage disparu", "Ce programme lit le nombre de pièces inspectées et mauvaises, et doit afficher le pourcentage de bonnes pièces avec 1 décimale. Il affiche 0. Corrige-le.",
                    "La division se fait entre deux entiers, et il manque le facteur 100.",
                    c`#include <stdio.h>

int main(void) {
    long inspectees = 0, mauvaises = 0;
    scanf("%ld %ld", &inspectees, &mauvaises);
    double pourcentage = (inspectees - mauvaises) / inspectees;
    printf("%.1f\n", pourcentage);
    return 0;
}`,
                    c`#include <stdio.h>

int main(void) {
    long inspectees = 0, mauvaises = 0;
    scanf("%ld %ld", &inspectees, &mauvaises);
    double pourcentage = 100.0 * (inspectees - mauvaises) / inspectees;
    printf("%.1f\n", pourcentage);
    return 0;
}`,
                    "100.0 placé en premier force tout le calcul en double.",
                    [t("2000 200", "90.0"), t("8 1", "87.5")])
            ]
        },
        {
            title: "5. Affichage avec printf (Ex050)",
            lesson: c`%d %i entier    %u non signé    %c caractère    %s texte
%f réel         %e notation scientifique        %x %X hexa    %o octal
%% affiche %

Largeur : %5d aligne à droite, %-5d à gauche.
Décimales : %.2f    Les deux : %8.2f
Largeur variable : printf("%*d", largeur, valeur);

Échappements : \n \t \\ \" '\x41' vaut 'A'.
'a' est un caractère, "a" une chaîne.`,
            exercises: [
                quiz("Caractères", "Qu'affiche ce code ?\n\nchar c = 'D';\nprintf(\"%c%c %d\", c + 1, 'z' - 2, 'B' - 'A');",
                    "Un caractère est un nombre.", "Ex 1", "'D'+1 = 'E', 'z'-2 = 'x', 'B'-'A' = 1.",
                    { program: inMain(`    char c = 'D';\n    printf("%c%c %d\\n", c + 1, 'z' - 2, 'B' - 'A');`) }),
                quiz("Largeurs", "Écris exactement ce qui s'affiche, avec les espaces :\n\nprintf(\"[%4d][%-4d][%6.2f]\", 7, 7, 3.14159);",
                    "La largeur inclut le point et les décimales.", "[   7][7   ][  3.14]", "%4d complète à gauche, %-4d à droite.",
                    { exact: true, program: inMain(`    printf("[%4d][%-4d][%6.2f]\\n", 7, 7, 3.14159);`) }),
                quiz("Bases", "Qu'affiche ce code ?\n\nprintf(\"%X %x %o\", 255, 26, 10);",
                    "Hexa majuscule, hexa minuscule, octal.", "FF 1a 12", "255 = FF, 26 = 1a, 10 = 12 en octal.",
                    { program: inMain(`    printf("%X %x %o\\n", 255, 26, 10);`) }),
                ex("Tableau de mesures", "Lis une tension puis un courant (réels). Affiche exactement deux lignes, avec 3 colonnes de largeur 8 séparées par | : un titre (U, I, P alignés à droite), puis les valeurs avec 2 décimales.",
                    "Utilise %8s pour les titres et %8.2f pour les valeurs.",
                    c`#include <stdio.h>

int main(void) {
    const int LARGEUR = 8;
    double tension = 0.0, courant = 0.0;
    scanf("%lf %lf", &tension, &courant);
    printf("%*s|%*s|%*s\n", LARGEUR, "U", LARGEUR, "I", LARGEUR, "P");
    printf("%*.2f|%*.2f|%*.2f\n", LARGEUR, tension, LARGEUR, courant, LARGEUR, tension * courant);
    return 0;
}`,
                    "Le * lit la largeur dans une constante.",
                    [t("12 0.2", "       U|       I|       P\n   12.00|    0.20|    2.40")])
            ]
        },
        {
            title: "6. Saisie avec scanf (Ex051)",
            lesson: c`n = scanf("%d %d", &i, &j);
scanf renvoie le nombre de valeurs lues : vérifie-le toujours.

Les espaces sont ignorés avant un nombre, pas avant %c.
Un caractère du format (comme ,) doit se trouver dans la saisie.
La lecture s'arrête au premier caractère qui ne convient pas.
%2d lit au maximum 2 chiffres. %*d lit sans enregistrer.

float : %f      double : %lf      short : %hd      long : %ld

Comparer des réels : fabs(x) < 1e-9 plutôt que x == 0.`,
            exercises: [
                quiz("Largeur de lecture", "i, j et n valent 0. L'utilisateur tape 1234567.\nn = scanf(\"%3d%2d\", &i, &j);\nDonne n, i, j.",
                    "On découpe selon les largeurs.", "2 123 45", "3 chiffres puis 2, le reste attend.",
                    { stdin: "1234567", program: inMain(`    int i = 0, j = 0, n = scanf("%3d%2d", &i, &j);\n    printf("%d %d %d\\n", n, i, j);`) }),
                quiz("Séparateur inattendu", "i, j valent 0. L'utilisateur tape : 5 ; 8\nn = scanf(\"%d,%d\", &i, &j);\nDonne n, i, j.",
                    "La virgule du format ne correspond pas.", "1 5 0", "La lecture s'arrête au point-virgule.",
                    { stdin: "5 ; 8", program: inMain(`    int i = 0, j = 0, n = scanf("%d,%d", &i, &j);\n    printf("%d %d %d\\n", n, i, j);`) }),
                ex("Saisie contrôlée", "Lis trois réels en une seule instruction. S'ils ne sont pas tous lus, affiche : donnees invalides et retourne 1. Sinon affiche leur somme avec 1 décimale.",
                    "if (scanf(...) != 3)",
                    c`#include <stdio.h>

int main(void) {
    double x = 0.0, y = 0.0, z = 0.0;
    if (scanf("%lf %lf %lf", &x, &y, &z) != 3) {
        printf("donnees invalides\n");
        return 1;
    }
    printf("%.1f\n", x + y + z);
    return 0;
}`,
                    "La valeur renvoyée par scanf détecte toute saisie incorrecte.",
                    [t("1 2 3.5", "6.5"), t("1 abc 3", "donnees invalides", 1)]),
                ex("Produit scalaire", "Lis x1 y1 x2 y2 (réels). Affiche : orthogonaux ou non orthogonaux. Utilise une tolérance de 1e-9. Retourne 1 (en affichant erreur) si la saisie est incorrecte.",
                    "p = x1*x2 + y1*y2, puis fabs(p) < 1e-9 avec <math.h>.",
                    c`#include <math.h>
#include <stdio.h>

int main(void) {
    const double TOLERANCE = 1e-9;
    double x1 = 0.0, y1 = 0.0, x2 = 0.0, y2 = 0.0;
    if (scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2) != 4) {
        printf("erreur\n");
        return 1;
    }
    if (fabs(x1 * x2 + y1 * y2) < TOLERANCE) {
        printf("orthogonaux\n");
    } else {
        printf("non orthogonaux\n");
    }
    return 0;
}`,
                    "Les arrondis empêchent souvent d'obtenir exactement 0.",
                    [t("1 0 0 1", "orthogonaux"), t("0.1 0.3 0.3 -0.1", "orthogonaux"), t("1 1 1 0", "non orthogonaux"), t("1 a", "erreur", 1)])
            ]
        },
        {
            title: "7. Opérateurs et bits (Ex060)",
            lesson: c`Priorité : ! ~ ++ --, puis * / %, + -, << >>, comparaisons, == !=,
&, ^, |, &&, ||, ?:, affectations, virgule.
&& passe avant ||.

i++ donne l'ancienne valeur puis ajoute 1. ++i ajoute d'abord.
Ne modifie pas deux fois la même variable dans une expression.

Masques :
mettre le bit n à 1 : r |= 1u << n;
mettre le bit n à 0 : r &= ~(1u << n);
inverser le bit n   : r ^= 1u << n;
tester le bit n     : (r >> n) & 1u
4 bits de poids faible : r & 0x0F`,
            exercises: [
                quiz("Logique", "x = 0 et y = 7. Que vaut (0 ou 1) :\nx > 0 && y > 0 || y == 7\nx > 0 && (y > 0 || y == 7)\n!x + !y",
                    "&& avant ||.", "1 0 1", "La parenthèse change le résultat ; !0 vaut 1 et !7 vaut 0.",
                    { program: inMain(`    int x = 0, y = 7;\n    printf("%d %d %d\\n", (x > 0 && y > 0) || y == 7, x > 0 && (y > 0 || y == 7), !x + !y);`) }),
                quiz("Pré et post", "Donne i, j, k après :\n\nint i = 3, j, k;\nj = i++;\nk = ++i;",
                    "Post : ancienne valeur. Pré : nouvelle.", "5 3 5", "j reçoit 3, puis i passe à 4 puis 5.",
                    { program: inMain(`    int i = 3, j, k;\n    j = i++;\n    k = ++i;\n    printf("%d %d %d\\n", i, j, k);`) }),
                quiz("Masques", "unsigned char d = 0x55, n = 3;\nDonne en hexadécimal (2 chiffres) :\nd | (1 << n)\nd & ~(1 << 2)\nd ^ 0xFF",
                    "0x55 = 0101 0101", "5D 51 AA", "Mise à 1, mise à 0, inversion de tous les bits.",
                    { anyCase: true, prefix: "0x", program: inMain(`    unsigned char d = 0x55, n = 3;\n    printf("%02X %02X %02X\\n", d | (1 << n), (unsigned char)(d & ~(1 << 2)), d ^ 0xFF);`) }),
                ex("Registre système", "Lis un registre 16 bits en hexadécimal et un numéro de bit n. Affiche sur une ligne, en hexadécimal sur 4 chiffres : bit n à 1, bit n à 0, bit n inversé.",
                    "Lis avec %x, affiche avec %04X.",
                    c`#include <stdio.h>

int main(void) {
    unsigned int r0 = 0, n = 0;
    scanf("%x %u", &r0, &n);
    const unsigned int masque = 1u << n;
    printf("%04X %04X %04X\n", r0 | masque, r0 & ~masque & 0xFFFFu, r0 ^ masque);
    return 0;
}`,
                    "Un seul masque sert aux trois opérations.",
                    [t("0055 3", "005D 0055 005D"), t("FFFF 0", "FFFF FFFE FFFE"), t("0 15", "8000 0000 8000")])
            ]
        },
        {
            title: "8. Tests et sélection (Ex070)",
            lesson: c`if (condition) { ... } else if (...) { ... } else { ... }
Mets toujours des accolades. Jamais de ; après if (...).
= affecte, == compare.

switch (code) {
    case 'A':
        ...
        break;      // sans break, on continue dans le cas suivant
    default:
        ...
}
case n'accepte qu'une constante entière.`,
            exercises: [
                quiz("switch sans break", "Qu'affiche ce code ?\n\nint n = 2;\nswitch (n) {\n    case 1: printf(\"a\");\n    case 2: printf(\"b\");\n    case 3: printf(\"c\"); break;\n    default: printf(\"d\");\n}",
                    "L'exécution continue jusqu'au break.", "bc", "On entre au case 2 et on traverse jusqu'au break.",
                    { program: inMain(`    int n = 2;\n    switch (n) {\n        case 1: printf("a"); /* fall through */\n        case 2: printf("b"); /* fall through */\n        case 3: printf("c"); break;\n        default: printf("d");\n    }`) }),
                bug("Le testeur de nombre", "Ce programme doit afficher nul, positif ou negatif. Il se trompe. Corrige-le.",
                    "Regarde attentivement le premier test.",
                    c`#include <stdio.h>

int main(void) {
    int n;
    scanf("%d", &n);
    if (n = 0)
        printf("nul\n");
    else if (n > 0)
        printf("positif\n");
    else
        printf("negatif\n");
    return 0;
}`,
                    c`#include <stdio.h>

int main(void) {
    int n = 0;
    scanf("%d", &n);
    if (n == 0) {
        printf("nul\n");
    } else if (n > 0) {
        printf("positif\n");
    } else {
        printf("negatif\n");
    }
    return 0;
}`,
                    "n = 0 affecte 0 et vaut faux : le test doit utiliser ==.",
                    [t("0", "nul"), t("10", "positif"), t("-3", "negatif")]),
                ex("Les remises", "Lis un montant. Remise : 5 % sous 100, 10 % sous 250, 15 % plus 20 CHF sous 1000, 15 % plus 120 CHF dès 1000. Affiche le montant à payer avec 2 décimales.",
                    "Une chaîne if / else if, du plus petit au plus grand.",
                    c`#include <stdio.h>

int main(void) {
    double montant = 0.0, taux = 0.0, forfait = 0.0;
    scanf("%lf", &montant);
    if (montant < 100) {
        taux = 0.05;
    } else if (montant < 250) {
        taux = 0.10;
    } else if (montant < 1000) {
        taux = 0.15;
        forfait = 20;
    } else {
        taux = 0.15;
        forfait = 120;
    }
    printf("%.2f\n", montant - montant * taux - forfait);
    return 0;
}`,
                    "Tester les limites (99.99, 100, 250, 1000) évite les mauvaises surprises.",
                    [t("50", "47.50"), t("100", "90.00"), t("300", "235.00"), t("1100", "815.00")])
            ]
        },
        {
            title: "9. Boucles (Ex071)",
            lesson: c`for (départ; condition; suite)   nombre de tours connu
while (condition)                 testée avant chaque tour
do { } while (condition);         au moins un tour, continue tant que c'est vrai

break quitte la boucle, continue passe au tour suivant.

Pour suivre une trace : fais un tableau avec la valeur de chaque variable
au test puis après chaque instruction.

Lire caractère par caractère :
int ch;
while ((ch = getchar()) != '\n' && ch != EOF) { ... }`,
            exercises: [
                quiz("Trace d'un while", "Qu'affiche ce code ? (valeurs séparées par des espaces)\n\nint i = 8;\nwhile (i--)\n    printf(\"%d \", --i);",
                    "Le test enlève 1, puis --i enlève encore 1.", "6 4 2 0", "Test : 8 devient 7, affichage de 6, et ainsi de suite jusqu'au test à 0.",
                    { program: inMain(`    int i = 8;\n    while (i--)\n        printf("%d ", --i);`) }),
                quiz("Condition avant ajout", "Qu'affiche ce code ?\n\nint i = 0;\nwhile (i < 7) {\n    i += 3;\n    printf(\"%d \", i);\n}",
                    "Le test a lieu avant l'ajout.", "3 6 9", "Quand i vaut 6, le test est vrai et on affiche 9.",
                    { program: inMain(`    int i = 0;\n    while (i < 7) {\n        i += 3;\n        printf("%d ", i);\n    }`) }),
                ex("Compter les caractères", "Lis une ligne avec getchar et affiche le nombre de caractères avant le retour à la ligne.",
                    "Arrête à '\\n' ou EOF.",
                    c`#include <stdio.h>

int main(void) {
    int compteur = 0;
    int ch = 0;
    while ((ch = getchar()) != '\n' && ch != EOF) {
        compteur++;
    }
    printf("%d\n", compteur);
    return 0;
}`,
                    "getchar renvoie un int pour pouvoir signaler EOF.",
                    [t("bonjour a tous", "14"), t("", "0")]),
                ex("Binaire vers entier", "Écris une fonction qui lit des caractères tant que ce sont des 0 ou des 1 et renvoie la valeur. Affiche-la.",
                    "À chaque chiffre : valeur = valeur * 2 + chiffre.",
                    c`#include <stdio.h>

unsigned int read_binary(void) {
    unsigned int value = 0;
    int ch = getchar();
    while (ch == '0' || ch == '1') {
        value = value * 2 + (unsigned int)(ch - '0');
        ch = getchar();
    }
    return value;
}

int main(void) {
    printf("%u\n", read_binary());
    return 0;
}`,
                    "ch - '0' transforme le caractère en chiffre.",
                    [t("1011", "11"), t("11111111", "255"), t("102", "2")]),
                ex("Afficher en binaire", "Écris une fonction qui affiche les 16 bits d'un nombre. Lis un entier de 0 à 65535.",
                    "Boucle du bit 15 au bit 0 : (v >> i) & 1.",
                    c`#include <stdio.h>

void print_binary(unsigned short value) {
    for (int bit = 15; bit >= 0; bit--) {
        printf("%u", (value >> bit) & 1u);
    }
    printf("\n");
}

int main(void) {
    unsigned short value = 0;
    scanf("%hu", &value);
    print_binary(value);
    return 0;
}`,
                    "Le décalage amène le bit voulu en position 0.",
                    [t("5", "0000000000000101"), t("65535", "1111111111111111")])
            ]
        },
        {
            title: "10. Tableaux (Ex080)",
            lesson: c`double t[10];                 indices 0 à 9
int n[] = {1, 2, 3};
#define LIGNES 3
double m[LIGNES][4] = {0};    tableau à 2 dimensions : m[ligne][colonne]

Un tableau passé à une fonction n'est pas copié : on passe son adresse,
et il faut passer aussi la taille.
double minimum(const double t[], int n);    syntaxe tableau
int find(const int* t, int n, int valeur);  syntaxe pointeur

const : la fonction ne modifie pas le tableau.`,
            exercises: [
                quiz("Déclarations", "#define N 10\nLesquelles compilent ? Réponds oui ou non :\nint t(3);\nint k, t[3], l;\nint t[N + 3];\nfloat t[3, 5] = {0};\nfloat t[3][5];",
                    "Les crochets sont obligatoires, une paire par dimension.", "non oui oui oui oui",
                    "t[3, 5] compile car la virgule vaut 5, mais ce n'est pas un tableau 2D.", { anyCase: true }),
                ex("Minimum", "Écris double minimum(const double t[], int n). Lis n puis n réels et affiche le minimum avec 2 décimales.",
                    "Pars de t[0].",
                    c`#include <stdio.h>

double minimum(const double t[], int n) {
    double result = t[0];
    for (int i = 1; i < n; i++) {
        if (t[i] < result) {
            result = t[i];
        }
    }
    return result;
}

int main(void) {
    double values[100] = {0};
    int n = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%lf", &values[i]);
    }
    printf("%.2f\n", minimum(values, n));
    return 0;
}`,
                    "Initialiser avec le premier élément fonctionne aussi avec des négatifs.",
                    [t("3 4.5 -1 2", "-1.00"), t("1 7", "7.00")]),
                ex("Recherche", "Écris int find(const int* t, int n, int value) qui renvoie la première position (depuis 0) ou -1. Lis n, les n entiers, puis la valeur.",
                    "return dès que trouvé.",
                    c`#include <stdio.h>

int find(const int* t, int n, int value) {
    for (int i = 0; i < n; i++) {
        if (*(t + i) == value) {
            return i;
        }
    }
    return -1;
}

int main(void) {
    int values[100] = {0};
    int n = 0, value = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &values[i]);
    }
    scanf("%d", &value);
    printf("%d\n", find(values, n, value));
    return 0;
}`,
                    "*(t + i) équivaut à t[i].",
                    [t("4 5 8 2 8 8", "1"), t("2 1 2 3", "-1")]),
                ex("Totaux", "Lis 2 lignes de 3 réels. Complète un tableau 3 x 4 avec les totaux par ligne et par colonne, puis affiche-le (%8.2f par case).",
                    "La dernière ligne et la dernière colonne accumulent les sommes.",
                    c`#include <stdio.h>

#define ROWS 3
#define COLS 4

void totals_print(double t[ROWS][COLS]) {
    for (int r = 0; r < ROWS - 1; r++) {
        for (int col = 0; col < COLS - 1; col++) {
            t[r][COLS - 1] += t[r][col];
            t[ROWS - 1][col] += t[r][col];
            t[ROWS - 1][COLS - 1] += t[r][col];
        }
    }
    for (int r = 0; r < ROWS; r++) {
        for (int col = 0; col < COLS; col++) {
            printf("%8.2f", t[r][col]);
        }
        printf("\n");
    }
}

int main(void) {
    double t[ROWS][COLS] = {{0}};
    for (int r = 0; r < ROWS - 1; r++) {
        for (int col = 0; col < COLS - 1; col++) {
            scanf("%lf", &t[r][col]);
        }
    }
    totals_print(t);
    return 0;
}`,
                    "Chaque valeur s'ajoute à son total de ligne, de colonne et au total général.",
                    [t("1 2 3\n4 5 6", "    1.00    2.00    3.00    6.00\n    4.00    5.00    6.00   15.00\n    5.00    7.00    9.00   21.00")])
            ]
        },
        {
            title: "11. Pointeurs et fonctions",
            lesson: c`Passage par copie : la fonction reçoit la valeur, l'original ne change pas.
Passage par adresse : elle reçoit un pointeur et peut modifier l'original.

void echange(int* a, int* b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
echange(&x, &y);

const int* p : on ne modifie pas la valeur pointée.
Style : en-tête de commentaire pour chaque fonction, noms parlants.`,
            exercises: [
                quiz("Copie ou adresse", "Qu'affiche ce code ?\n\nvoid f(int a, int* b) { a += 10; *b += 10; }\n...\nint x = 1, y = 2;\nf(x, &y);\nprintf(\"%d %d\", x, y);",
                    "Seul le pointeur modifie l'original.", "1 12", "a est une copie de x.",
                    { program: "#include <stdio.h>\nvoid f(int a, int* b) { a += 10; *b += 10; (void)a; }\nint main(void) { int x = 1, y = 2; f(x, &y); printf(\"%d %d\\n\", x, y); return 0; }" }),
                ex("Échanger", "Lis deux entiers, échange-les avec une fonction utilisant des pointeurs, affiche-les.",
                    "Une variable temporaire.",
                    c`#include <stdio.h>

void swap(int* a, int* b) {
    const int tmp = *a;
    *a = *b;
    *b = tmp;
}

int main(void) {
    int x = 0, y = 0;
    scanf("%d %d", &x, &y);
    swap(&x, &y);
    printf("%d %d\n", x, y);
    return 0;
}`,
                    "Les adresses permettent de modifier x et y.",
                    [t("1 2", "2 1"), t("-5 9", "9 -5")]),
                ex("Découper une durée", "Écris void duration_split(int total, int* h, int* m, int* s). Lis des secondes et affiche HH:MM:SS (2 chiffres).",
                    "%02d complète avec des zéros.",
                    c`#include <stdio.h>

void duration_split(int total, int* h, int* m, int* s) {
    *h = total / 3600;
    *m = total % 3600 / 60;
    *s = total % 60;
}

int main(void) {
    int total = 0, h = 0, m = 0, s = 0;
    scanf("%d", &total);
    duration_split(total, &h, &m, &s);
    printf("%02d:%02d:%02d\n", h, m, s);
    return 0;
}`,
                    "Une fonction peut renvoyer plusieurs résultats par pointeurs.",
                    [t("52536", "14:35:36"), t("59", "00:00:59")])
            ]
        },
        {
            title: "12. Chaînes de caractères",
            lesson: c`char text[32];   31 caractères utiles + le '\0' final

<string.h> :
strlen(s)                longueur
strcmp(a, b) == 0        chaînes identiques (jamais ==)
snprintf(dest, sizeof(dest), "%s", src);   copie sans débordement

fgets(ligne, sizeof(ligne), stdin);   lit une ligne avec les espaces
ligne[strcspn(ligne, "\n")] = '\0';   enlève le retour à la ligne`,
            exercises: [
                ex("Longueur d'une ligne", "Lis une ligne complète avec fgets et affiche sa longueur sans le retour à la ligne.",
                    "strcspn puis strlen.",
                    c`#include <stdio.h>
#include <string.h>

int main(void) {
    char line[128] = "";
    fgets(line, sizeof(line), stdin);
    line[strcspn(line, "\n")] = '\0';
    printf("%zu\n", strlen(line));
    return 0;
}`,
                    "%zu affiche un size_t.",
                    [t("Fin du cours", "12"), t("a", "1")]),
                ex("Copie tronquée", "Lis une ligne et copie-la dans un tableau de 8 caractères sans déborder. Affiche la copie.",
                    "snprintf tronque tout seul.",
                    c`#include <stdio.h>
#include <string.h>

int main(void) {
    char line[128] = "";
    char label[8] = "";
    fgets(line, sizeof(line), stdin);
    line[strcspn(line, "\n")] = '\0';
    snprintf(label, sizeof(label), "%.7s", line);
    printf("%s\n", label);
    return 0;
}`,
                    "7 caractères au maximum, plus le '\\0'.",
                    [t("Fin du cours", "Fin du "), t("abc", "abc")])
            ]
        },
        {
            title: "13. Structures et time.h (labo Alarme)",
            lesson: c`typedef struct {
    struct tm time;    // champs tm_hour, tm_min, tm_sec...
    char text[32];
} Alarm;

Par adresse : pAlarm->time.tm_hour

<time.h> :
time_t now = time(NULL);
struct tm* local = localtime(&now);
char buffer[9];
strftime(buffer, sizeof(buffer), "%H:%M:%S", local);

<stdbool.h> donne bool, true, false.
sscanf(texte, "%d:%d", &h, &m) découpe "HH:MM".`,
            exercises: [
                ex("Initialiser une alarme", "Écris alarm_init(Alarm*, int hours, int minutes, const char* str) et alarm_print(const Alarm*) qui affiche HH:MM puis le libellé. Dans main, lis les heures, les minutes et un mot, puis affiche.",
                    "Alarm alarm = {0}; puis pAlarm->time.tm_hour = hours;",
                    c`#include <stdio.h>
#include <time.h>

typedef struct {
    struct tm time;
    char text[32];
} Alarm;

void alarm_init(Alarm* pAlarm, int hours, int minutes, const char* str) {
    *pAlarm = (Alarm){0};
    pAlarm->time.tm_hour = hours;
    pAlarm->time.tm_min = minutes;
    snprintf(pAlarm->text, sizeof(pAlarm->text), "%s", str);
}

void alarm_print(const Alarm* pAlarm) {
    char buffer[6] = "";
    strftime(buffer, sizeof(buffer), "%H:%M", &pAlarm->time);
    printf("%s %s\n", buffer, pAlarm->text);
}

int main(void) {
    int hours = 0, minutes = 0;
    char word[32] = "";
    scanf("%d %d %31s", &hours, &minutes, word);
    Alarm alarm;
    alarm_init(&alarm, hours, minutes, word);
    alarm_print(&alarm);
    return 0;
}`,
                    "strftime formate une struct tm, avec les zéros.",
                    [t("12 0 Pause", "12:00 Pause"), t("9 5 Cours", "09:05 Cours")]),
                ex("Comparer les heures", "Écris bool struct_tm_compare(const struct tm* a, const struct tm* b) (mêmes heure et minute). Lis h1 m1 h2 m2 et affiche oui ou non.",
                    "Retourne le résultat de la condition.",
                    c`#include <stdbool.h>
#include <stdio.h>
#include <time.h>

bool struct_tm_compare(const struct tm* a, const struct tm* b) {
    return a->tm_hour == b->tm_hour && a->tm_min == b->tm_min;
}

int main(void) {
    struct tm first = {0};
    struct tm second = {0};
    scanf("%d %d %d %d", &first.tm_hour, &first.tm_min, &second.tm_hour, &second.tm_min);
    printf("%s\n", struct_tm_compare(&first, &second) ? "oui" : "non");
    return 0;
}`,
                    "Les secondes sont ignorées.",
                    [t("12 0 12 0", "oui"), t("12 0 12 1", "non"), t("8 30 9 30", "non")]),
                ex("Valider HH:MM", "Écris bool time_parse(const char* str, int* h, int* m). Lis un texte et affiche les heures et minutes, ou invalide avec le code 1. Heures 0-23, minutes 0-59, rien après.",
                    "sscanf avec \"%2d:%2d%c\" doit renvoyer exactement 2.",
                    c`#include <stdbool.h>
#include <stdio.h>

bool time_parse(const char* str, int* h, int* m) {
    char extra = '\0';
    if (sscanf(str, "%2d:%2d%c", h, m, &extra) != 2) {
        return false;
    }
    return *h >= 0 && *h <= 23 && *m >= 0 && *m <= 59;
}

int main(void) {
    char text[32] = "";
    int h = 0, m = 0;
    scanf("%31s", text);
    if (!time_parse(text, &h, &m)) {
        printf("invalide\n");
        return 1;
    }
    printf("%d %d\n", h, m);
    return 0;
}`,
                    "Le %c détecte les caractères en trop.",
                    [t("14:35", "14 35"), t("24:00", "invalide", 1), t("12:5x", "invalide", 1), t("midi", "invalide", 1)])
            ]
        },
        {
            title: "14. Ligne de commande (labo Alarme)",
            lesson: c`int main(int argc, char* argv[])

./alarm -t 12:00 -s "Fin du cours"
argc = 5, argv[1] = "-t", argv[2] = "12:00", argv[4] = "Fin du cours"

Compare avec strcmp(argv[i], "--help") == 0.
Avant de lire argv[i + 1], vérifie que i + 1 < argc.
atoi convertit un texte en entier.
return 0 : succès, return 1 : mauvais paramètre.

Dans « Arguments », mets des guillemets autour d'un texte avec espaces.`,
            exercises: [
                ex("Somme des arguments", "Affiche la somme des entiers passés en arguments.",
                    "Boucle de 1 à argc - 1 avec atoi.",
                    c`#include <stdio.h>
#include <stdlib.h>

int main(int argc, char* argv[]) {
    int sum = 0;
    for (int i = 1; i < argc; i++) {
        sum += atoi(argv[i]);
    }
    printf("%d\n", sum);
    return 0;
}`,
                    "argv[0] est le nom du programme, on commence à 1.",
                    [a(["3", "4", "5"], "12"), a([], "0")]),
                ex("Options", "--version affiche : alarm 1.0 ; --help affiche : usage: alarm [-t HH:MM] [-s TEXT] ; sans argument affiche : Press Ctrl + C to quit ; toute autre chose affiche : erreur (code 1).",
                    "strcmp(argv[1], \"--help\") == 0",
                    c`#include <stdio.h>
#include <string.h>

int main(int argc, char* argv[]) {
    if (argc == 1) {
        printf("Press Ctrl + C to quit\n");
        return 0;
    }
    if (strcmp(argv[1], "--version") == 0) {
        printf("alarm 1.0\n");
        return 0;
    }
    if (strcmp(argv[1], "--help") == 0) {
        printf("usage: alarm [-t HH:MM] [-s TEXT]\n");
        return 0;
    }
    printf("erreur\n");
    return 1;
}`,
                    "Chaque cas se termine par son propre code de retour.",
                    [a(["--version"], "alarm 1.0"), a(["--help"], "usage: alarm [-t HH:MM] [-s TEXT]"), a([], "Press Ctrl + C to quit"), a(["-x"], "erreur", 1)])
            ]
        },
        {
            title: "15. Listes chaînées (labo FIFO)",
            lesson: c`typedef struct Node {
    int data;
    struct Node* next;
} Node;

typedef struct {
    Node* head;   // on retire ici
    Node* tail;   // on ajoute ici
} List;

Ajouter en queue : malloc, remplir, next = NULL,
puis tail->next = node (ou head = node si la liste est vide), tail = node.

Retirer en tête : garder head, avancer head, free.
Si la liste devient vide, tail = NULL.

Parcours : for (const Node* n = list->head; n != NULL; n = n->next)`,
            exercises: [
                quiz("Ordre FIFO", "Dans une file vide : push(1), push(2), pop, push(3), pop. Que reste-t-il dans la file ?",
                    "Le premier entré sort le premier.", "3", "Les deux pop retirent 1 puis 2."),
                ex("Une file d'entiers", "Lis des entiers jusqu'à la fin de la saisie, enfile-les, puis défile-les en les affichant séparés par des espaces. Écris initList, push, pop (bool) et freeList.",
                    "pop copie la valeur dans *value avant de libérer le nœud.",
                    c`#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node* next;
} Node;

typedef struct {
    Node* head;
    Node* tail;
} List;

void initList(List* list) {
    list->head = NULL;
    list->tail = NULL;
}

bool push(List* list, int value) {
    Node* node = malloc(sizeof(Node));
    if (node == NULL) {
        return false;
    }
    node->data = value;
    node->next = NULL;
    if (list->tail == NULL) {
        list->head = node;
    } else {
        list->tail->next = node;
    }
    list->tail = node;
    return true;
}

bool pop(List* list, int* value) {
    Node* first = list->head;
    if (first == NULL) {
        return false;
    }
    *value = first->data;
    list->head = first->next;
    if (list->head == NULL) {
        list->tail = NULL;
    }
    free(first);
    return true;
}

void freeList(List* list) {
    int unused = 0;
    while (pop(list, &unused)) {
    }
}

int main(void) {
    List list;
    initList(&list);
    int value = 0;
    while (scanf("%d", &value) == 1) {
        push(&list, value);
    }
    while (pop(&list, &value)) {
        printf("%d ", value);
    }
    printf("\n");
    freeList(&list);
    return 0;
}`,
                    "head et tail permettent d'ajouter et de retirer sans parcourir la liste.",
                    [t("1 2 3", "1 2 3"), t("42", "42")]),
                ex("Types de capteur", "Avec enum {TEMPERATURE, HUMIDITY, PRESSURE}, écris const char* typeToString(SensorType). Lis des entiers et affiche le libellé de chacun, un par ligne (INCONNU sinon).",
                    "Un switch qui retourne une chaîne.",
                    c`#include <stdio.h>

typedef enum {
    TEMPERATURE = 0,
    HUMIDITY = 1,
    PRESSURE = 2
} SensorType;

const char* typeToString(SensorType type) {
    switch (type) {
        case TEMPERATURE: return "TEMPERATURE";
        case HUMIDITY:    return "HUMIDITY";
        case PRESSURE:    return "PRESSURE";
        default:          return "INCONNU";
    }
}

int main(void) {
    int value = 0;
    while (scanf("%d", &value) == 1) {
        printf("%s\n", typeToString((SensorType)value));
    }
    return 0;
}`,
                    "Chaque return évite d'avoir besoin de break.",
                    [t("0 2 1", "TEMPERATURE\nPRESSURE\nHUMIDITY"), t("7", "INCONNU")])
            ]
        },
        {
            title: "16. Fichiers (labo FIFO)",
            lesson: c`FILE* f = fopen("mesures.csv", "r");   // "w" écrire, "rb"/"wb" binaire
if (f == NULL) { ... }
fclose(f);

Texte : fprintf, fscanf, fgets.
Sauter l'en-tête : fgets(ligne, sizeof(ligne), f);
Lire une ligne CSV :
while (fscanf(f, "%d,%lf,%d", &id, &value, &type) == 3) { ... }

Binaire :
fwrite(&n, sizeof(n), 1, f);
fread(&n, sizeof(n), 1, f);

Ici le programme crée lui-même ses fichiers avant de les relire.

Plusieurs fichiers : les déclarations vont dans list.h (avec #ifndef LIST_H
/ #define LIST_H / #endif), le code dans list.c qui fait #include "list.h".
gcc -Wall -Wextra -std=c11 main.c list.c -o app`,
            exercises: [
                quiz("Compilation séparée", "Quel mot-clé de préprocesseur écrit-on dans main.c pour utiliser list.h ? Écris la ligne complète.",
                    "Des guillemets pour tes propres fichiers.", "#include \"list.h\"", "Les chevrons sont réservés aux bibliothèques du système."),
                ex("Écrire puis relire", "Lis des entiers, écris-les dans un fichier texte nombres.txt, ferme-le, relis-le et affiche la somme.",
                    "Deux fopen : \"w\" puis \"r\".",
                    c`#include <stdio.h>

int main(void) {
    int value = 0;
    FILE* output = fopen("nombres.txt", "w");
    if (output == NULL) {
        return 1;
    }
    while (scanf("%d", &value) == 1) {
        fprintf(output, "%d\n", value);
    }
    fclose(output);

    FILE* input = fopen("nombres.txt", "r");
    if (input == NULL) {
        return 1;
    }
    int sum = 0;
    while (fscanf(input, "%d", &value) == 1) {
        sum += value;
    }
    fclose(input);
    printf("%d\n", sum);
    return 0;
}`,
                    "Fermer le fichier garantit que tout est écrit.",
                    [t("1 2 3", "6"), t("10 -4", "6")]),
                ex("Fichier binaire", "Lis n puis n réels. Écris n puis les valeurs dans data.bin, relis le fichier et affiche les valeurs avec 1 décimale, séparées par des espaces.",
                    "fwrite(values, sizeof(double), n, f)",
                    c`#include <stdio.h>

int main(void) {
    double values[100] = {0};
    int n = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%lf", &values[i]);
    }
    FILE* output = fopen("data.bin", "wb");
    if (output == NULL) {
        return 1;
    }
    fwrite(&n, sizeof(n), 1, output);
    fwrite(values, sizeof(double), (size_t)n, output);
    fclose(output);

    FILE* input = fopen("data.bin", "rb");
    if (input == NULL) {
        return 1;
    }
    int count = 0;
    if (fread(&count, sizeof(count), 1, input) != 1) {
        fclose(input);
        return 1;
    }
    for (int i = 0; i < count; i++) {
        double value = 0.0;
        if (fread(&value, sizeof(value), 1, input) == 1) {
            printf("%.1f ", value);
        }
    }
    printf("\n");
    fclose(input);
    return 0;
}`,
                    "Le nombre d'éléments écrit en tête indique combien relire.",
                    [t("3 1.5 2 3.5", "1.5 2.0 3.5")])
            ]
        },
        {
            title: "17. Travaux pratiques",
            lesson: c`Méthode pour un labo :
1. Lire tout l'énoncé et noter les cas d'erreur.
2. Définir les types.
3. Écrire une fonction à la fois et la tester.
4. Compiler souvent avec -Wall -Wextra.
5. Relire le style : en-têtes de fonctions, const, noms, indentation.

Les chapitres 11 à 16 contiennent toutes les briques nécessaires.

L'attente en temps réel du labo Alarme (boucle sur time()) ne peut pas
tourner ici : teste cette partie sur ton PC.`,
            exercises: [
                ex("Alarme : les paramètres", "Programme alarm complet sans l'attente.\n--help : affiche usage: alarm [-t HH:MM] [-s TEXT]\n--version : affiche alarm 1.0\n-t HH:MM et -s TEXT, dans n'importe quel ordre : affiche alarme HH:MM : TEXT\nParamètre inconnu, manquant ou heure invalide : affiche erreur et retourne 1. Les deux options -t et -s sont obligatoires ici.",
                    "Parcours argv avec un indice ; pour -t et -s, avance de 2 après avoir vérifié i + 1 < argc.",
                    c`#include <stdbool.h>
#include <stdio.h>
#include <string.h>
#include <time.h>

typedef struct {
    struct tm time;
    char text[32];
} Alarm;

static bool time_parse(const char* str, int* h, int* m) {
    char extra = '\0';
    if (sscanf(str, "%2d:%2d%c", h, m, &extra) != 2) {
        return false;
    }
    return *h >= 0 && *h <= 23 && *m >= 0 && *m <= 59;
}

static void help_print(void) {
    printf("usage: alarm [-t HH:MM] [-s TEXT]\n");
}

int main(int argc, char* argv[]) {
    Alarm alarm = {0};
    bool hasTime = false;
    bool hasText = false;

    for (int i = 1; i < argc; i++) {
        if (strcmp(argv[i], "--help") == 0) {
            help_print();
            return 0;
        }
        if (strcmp(argv[i], "--version") == 0) {
            printf("alarm 1.0\n");
            return 0;
        }
        if (strcmp(argv[i], "-t") == 0 && i + 1 < argc) {
            if (!time_parse(argv[++i], &alarm.time.tm_hour, &alarm.time.tm_min)) {
                printf("erreur\n");
                return 1;
            }
            hasTime = true;
        } else if (strcmp(argv[i], "-s") == 0 && i + 1 < argc) {
            snprintf(alarm.text, sizeof(alarm.text), "%s", argv[++i]);
            hasText = true;
        } else {
            printf("erreur\n");
            return 1;
        }
    }

    if (!hasTime || !hasText) {
        printf("erreur\n");
        return 1;
    }
    char buffer[6] = "";
    strftime(buffer, sizeof(buffer), "%H:%M", &alarm.time);
    printf("alarme %s : %s\n", buffer, alarm.text);
    return 0;
}`,
                    "Les drapeaux hasTime et hasText permettent n'importe quel ordre.",
                    [a(["-t", "12:00", "-s", "Fin du cours"], "alarme 12:00 : Fin du cours"), a(["-s", "Pause", "-t", "9:05"], "alarme 09:05 : Pause"),
                     a(["--help"], "usage: alarm [-t HH:MM] [-s TEXT]"), a(["--version"], "alarm 1.0"),
                     a(["-t", "25:00", "-s", "x"], "erreur", 1), a(["-t"], "erreur", 1)]),
                {
                    ...ex("File de mesures", "Complète le programme : extract lit mesures.csv (créé par createCsv) dans une liste FIFO, puis le main l'affiche.\nUsage : app mesures.csv [-s sortie.bin]\nSans fichier : affiche usage et retourne 1. -s sans nom : affiche erreur et retourne 1.\nChaque ligne : Measurement #1  | value=21.50    | type=TEMPERATURE (format \"  Measurement #%-2d | value=%-8.2f | type=%s\").\nAvec -s : écris le nombre puis les mesures (avec pop) et affiche : 4 mesures enregistrees\n\nContenu du CSV :\n" + MEASURES,
                        "Commence par initList, push et printList, puis extract (fgets pour l'en-tête, fscanf \"%d,%lf,%d\").",
                        `#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef enum { TEMPERATURE = 0, HUMIDITY = 1, PRESSURE = 2 } SensorType;
typedef struct { int id; double value; SensorType type; } Measurement;
typedef struct Node { Measurement data; struct Node* next; } Node;
typedef struct { Node* head; Node* tail; } List;

${CREATE_CSV}

static void initList(List* list) {
    list->head = NULL;
    list->tail = NULL;
}

static bool push(List* list, Measurement m) {
    Node* node = malloc(sizeof(Node));
    if (node == NULL) {
        return false;
    }
    node->data = m;
    node->next = NULL;
    if (list->tail == NULL) {
        list->head = node;
    } else {
        list->tail->next = node;
    }
    list->tail = node;
    return true;
}

static bool pop(List* list, Measurement* m) {
    Node* first = list->head;
    if (first == NULL) {
        return false;
    }
    *m = first->data;
    list->head = first->next;
    if (list->head == NULL) {
        list->tail = NULL;
    }
    free(first);
    return true;
}

static const char* typeToString(SensorType type) {
    switch (type) {
        case TEMPERATURE: return "TEMPERATURE";
        case HUMIDITY:    return "HUMIDITY";
        case PRESSURE:    return "PRESSURE";
        default:          return "INCONNU";
    }
}

static void printList(const List* list) {
    for (const Node* n = list->head; n != NULL; n = n->next) {
        printf("  Measurement #%-2d | value=%-8.2f | type=%s\\n",
               n->data.id, n->data.value, typeToString(n->data.type));
    }
}

static void freeList(List* list) {
    Measurement unused;
    while (pop(list, &unused)) {
    }
}

static bool extract(const char* filename, List* list) {
    FILE* file = fopen(filename, "r");
    if (file == NULL) {
        return false;
    }
    char header[64] = "";
    bool ok = fgets(header, sizeof(header), file) != NULL;
    int id = 0, type = 0;
    double value = 0.0;
    while (ok && fscanf(file, "%d,%lf,%d", &id, &value, &type) == 3) {
        ok = push(list, (Measurement){id, value, (SensorType)type});
    }
    fclose(file);
    return ok;
}

int main(int argc, char* argv[]) {
    createCsv();
    if (argc < 2) {
        printf("usage\\n");
        return 1;
    }
    const bool save = argc > 2 && strcmp(argv[2], "-s") == 0;
    if (save && argc < 4) {
        printf("erreur\\n");
        return 1;
    }
    List list;
    initList(&list);
    if (!extract(argv[1], &list)) {
        printf("erreur\\n");
        freeList(&list);
        return 1;
    }
    printList(&list);
    if (save) {
        FILE* output = fopen(argv[3], "wb");
        if (output == NULL) {
            freeList(&list);
            return 1;
        }
        int count = 0;
        for (const Node* n = list.head; n != NULL; n = n->next) {
            count++;
        }
        fwrite(&count, sizeof(count), 1, output);
        Measurement m;
        while (pop(&list, &m)) {
            fwrite(&m, sizeof(m), 1, output);
        }
        fclose(output);
        printf("%d mesures enregistrees\\n", count);
    }
    freeList(&list);
    return 0;
}`,
                        "Compter avant de défiler permet d'écrire le nombre en tête du fichier.",
                        (() => {
                            const rows = ["  Measurement #1  | value=21.50    | type=TEMPERATURE",
                                "  Measurement #2  | value=55.20    | type=HUMIDITY",
                                "  Measurement #3  | value=1013.00  | type=PRESSURE",
                                "  Measurement #4  | value=22.30    | type=TEMPERATURE"].join("\n");
                            return [a(["mesures.csv"], rows), a(["mesures.csv", "-s", "sortie.bin"], rows + "\n4 mesures enregistrees"),
                                a([], "usage", 1), a(["mesures.csv", "-s"], "erreur", 1)];
                        })()),
                    starter: `#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef enum { TEMPERATURE = 0, HUMIDITY = 1, PRESSURE = 2 } SensorType;
typedef struct { int id; double value; SensorType type; } Measurement;
typedef struct Node { Measurement data; struct Node* next; } Node;
typedef struct { Node* head; Node* tail; } List;

${CREATE_CSV}

int main(int argc, char* argv[]) {
    createCsv();

    return 0;
}`
                }
            ]
        }
    ];

    return { CHAPTERS };
})();
