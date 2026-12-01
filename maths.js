// Générateur de calculs, partagé par le concours et le mode solo
window.Maths = (() => {
    const int = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
    const pick = (list) => list[int(0, list.length - 1)];

    const OPERATIONS = {
        add: { label: "Addition +", make: (n) => { const a = int(1, n.add), b = int(1, n.add); return [`${a} + ${b}`, a + b]; } },
        sub: { label: "Soustraction −", make: (n) => { const a = int(1, n.add), b = int(1, n.add); return [`${Math.max(a, b)} − ${Math.min(a, b)}`, Math.abs(a - b)]; } },
        mul: { label: "Multiplication ×", make: (n) => { const a = int(2, n.mul), b = int(2, 12); return [`${a} × ${b}`, a * b]; } },
        div: { label: "Division ÷", make: (n) => { const b = int(2, 12), q = int(2, n.mul); return [`${b * q} ÷ ${b}`, q]; } },
        pow: { label: "Puissances", make: (n) => { const e = pick([2, 2, 3]), a = int(2, e === 2 ? n.square : 6); return [`${a}${e === 2 ? "²" : "³"}`, a ** e]; } },
        sqrt: { label: "Racines carrées", make: (n) => { const a = int(2, n.square); return [`√${a * a}`, a]; } },
        pct: { label: "Pourcentages", make: (n) => { const p = pick([10, 20, 25, 50, 75]), v = int(1, n.mul) * 20; return [`${p} % de ${v}`, p * v / 100]; } },
        eq: { label: "Équations (trouver x)", make: (n) => { const a = int(2, 9), x = int(1, n.mul), b = int(1, n.add); return [`${a}x + ${b} = ${a * x + b}`, x]; } }
    };

    const LEVELS = {
        facile: { add: 20, mul: 9, square: 10 },
        moyen: { add: 100, mul: 15, square: 15 },
        difficile: { add: 1000, mul: 40, square: 25 }
    };

    function questions({ operations, level, count }) {
        return Array.from({ length: count }, () => {
            const [text, answer] = OPERATIONS[pick(operations)].make(LEVELS[level]);
            return { text, answer };
        });
    }

    // Renvoie null si la saisie n'est pas un nombre
    function readNumber(input) {
        const text = input.trim().replace(",", ".").replace("−", "-");
        return text === "" || Number.isNaN(Number(text)) ? null : Number(text);
    }

    return { OPERATIONS, LEVELS, questions, readNumber };
})();
