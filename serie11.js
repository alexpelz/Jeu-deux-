// Série 11 (forme exponentielle) : énoncés, solutions et correcteur automatique
window.Serie11 = (() => {
    /* ---------- Nombres complexes ---------- */

    const C = (re, im = 0) => ({ re, im });
    const add = (a, b) => C(a.re + b.re, a.im + b.im);
    const sub = (a, b) => C(a.re - b.re, a.im - b.im);
    const mul = (a, b) => C(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
    const div = (a, b) => {
        const d = b.re * b.re + b.im * b.im;
        return C((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d);
    };
    const abs = (a) => Math.hypot(a.re, a.im);
    const exp = (a) => C(Math.exp(a.re) * Math.cos(a.im), Math.exp(a.re) * Math.sin(a.im));
    const ln = (a) => C(Math.log(abs(a)), Math.atan2(a.im, a.re));

    function pow(a, b) {
        if (b.im === 0 && Number.isInteger(b.re) && Math.abs(b.re) <= 50) {
            let result = C(1);
            for (let i = 0; i < Math.abs(b.re); i++) result = mul(result, a);
            return b.re < 0 ? div(C(1), result) : result;
        }
        return abs(a) === 0 ? C(0) : exp(mul(b, ln(a)));
    }

    const realOnly = (f) => (a) => {
        if (Math.abs(a.im) > 1e-9) throw new Error("Cette fonction attend un nombre réel.");
        return C(f(a.re));
    };

    const FUNCTIONS = {
        sqrt: (a) => Math.abs(a.im) < 1e-12 && a.re >= 0 ? C(Math.sqrt(a.re)) : pow(a, C(0.5)),
        exp,
        ln,
        cos: realOnly(Math.cos),
        sin: realOnly(Math.sin),
        tan: realOnly(Math.tan),
        arctan: realOnly(Math.atan),
        atan: realOnly(Math.atan)
    };

    /* ---------- Lecture d'une réponse tapée au clavier ---------- */

    const NAMES = [...Object.keys(FUNCTIONS), "alpha", "beta", "phi", "pi", "E0", "e", "j", "w", "R", "L", "C"]
        .sort((a, b) => b.length - a.length);

    function tokenize(input) {
        const text = input
            .replace(/(\d),(\d)/g, "$1.$2")
            .replace(/π/g, " pi ").replace(/ω/g, " w ").replace(/[φϕ]/g, " phi ")
            .replace(/α/g, " alpha ").replace(/β/g, " beta ").replace(/√/g, " sqrt ")
            .replace(/[−–]/g, "-").replace(/[·×]/g, "*").replace(/÷/g, "/")
            .replace(/²/g, "^2").replace(/³/g, "^3");
        const tokens = [];
        let i = 0;
        while (i < text.length) {
            const rest = text.slice(i);
            const space = rest.match(/^\s+/);
            const number = rest.match(/^\d+(\.\d+)?/);
            const name = NAMES.find(n => rest.startsWith(n));
            if (space) i += space[0].length;
            else if (number) { tokens.push({ number: Number(number[0]) }); i += number[0].length; }
            else if (name) { tokens.push({ name }); i += name.length; }
            else if ("+-*/^()".includes(rest[0])) { tokens.push({ op: rest[0] }); i++; }
            else throw new Error(`Symbole non reconnu : « ${rest[0]} »`);
        }
        return tokens;
    }

    function evaluate(input, variables = {}) {
        const tokens = tokenize(input);
        let position = 0;
        const peek = () => tokens[position];
        const eat = (op) => peek()?.op === op && ++position;

        function sum() {
            let value = product();
            for (;;) {
                if (eat("+")) value = add(value, product());
                else if (eat("-")) value = sub(value, product());
                else return value;
            }
        }

        function product() {
            let value = signed();
            for (;;) {
                const next = peek();
                if (eat("*")) value = mul(value, signed());
                else if (eat("/")) value = div(value, signed());
                else if (next && (next.op === "(" || next.op === undefined)) value = mul(value, power());
                else return value;
            }
        }

        function signed() {
            if (eat("-")) return sub(C(0), signed());
            if (eat("+")) return signed();
            return power();
        }

        function power() {
            const base = atom();
            return eat("^") ? pow(base, signed()) : base;
        }

        function atom() {
            const token = tokens[position++];
            if (!token) throw new Error("Expression incomplète.");
            if (token.number !== undefined) return C(token.number);
            if (token.op === "(") {
                const value = sum();
                if (!eat(")")) throw new Error("Il manque une parenthèse « ) ».");
                return value;
            }
            if (FUNCTIONS[token.name]) return FUNCTIONS[token.name](atom());
            if (token.name === "pi") return C(Math.PI);
            if (token.name === "e") return C(Math.E);
            if (token.name === "j") return C(0, 1);
            if (token.name in variables) return C(variables[token.name]);
            throw new Error(token.name ? `« ${token.name} » n'est pas utilisé dans cette question.` : "Expression mal écrite.");
        }

        const result = sum();
        if (position < tokens.length) throw new Error("Expression mal écrite (parenthèse en trop ?).");
        return result;
    }

    /* ---------- Les exercices ---------- */

    // type : cart (cartésienne), expo (exponentielle), val (valeur), arg (à 2π près), argp (argument principal)
    const q = (label, type, answer, variables) => ({ label, type, answer, variables });
    const POSITIVE = [0.5, 2];
    const circuit = { w: [0.3, 3], R: POSITIVE, L: POSITIVE, C: POSITIVE };
    const belowResonance = { E0: [1, 5], w: [0.1, 0.45], R: POSITIVE, L: POSITIVE, C: POSITIVE };

    const EXERCISES = [
        {
            title: "Exercice 1",
            text: "Mettre les nombres suivants sous forme cartésienne :",
            questions: [
                q("a)\\; e^{j\\frac{\\pi}{4}}", "cart", "sqrt(2)/2 + j*sqrt(2)/2"),
                q("b)\\; e^{-j\\frac{\\pi}{3}}", "cart", "1/2 - j*sqrt(3)/2"),
                q("c)\\; e^{-j\\frac{\\pi}{2}}", "cart", "-j"),
                q("d)\\; \\sqrt{2}\\,e^{j\\frac{19\\pi}{4}}", "cart", "-1 + j"),
                q("e)\\; \\frac{1}{\\sqrt{3}}\\,e^{-j\\frac{8\\pi}{3}}", "cart", "-sqrt(3)/6 - j/2")
            ]
        },
        {
            title: "Exercice 2",
            text: "Mettre les nombres suivants sous forme exponentielle :",
            questions: [
                q("a)\\; 1+j\\sqrt{3}", "expo", "2*e^(j*pi/3)"),
                q("b)\\; -1-j", "expo", "sqrt(2)*e^(-j*3*pi/4)"),
                q("c)\\; -\\sqrt{3}-j", "expo", "2*e^(-j*5*pi/6)"),
                q("d)\\; -1", "expo", "e^(j*pi)"),
                q("e)\\; -j", "expo", "e^(-j*pi/2)")
            ]
        },
        {
            title: "Exercice 3",
            text: "Soient les deux nombres ci-dessous. Calculer les grandeurs demandées (valeurs exactes ou 3 décimales).",
            formula: "z_1 = 2{,}1\\,e^{0{,}2j} \\qquad z_2 = 0{,}75\\,e^{-0{,}4j}",
            questions: [
                q("|z_1|", "val", "2.1"),
                q("\\arg(z_1)", "arg", "0.2"),
                q("\\mathrm{Re}(z_1)", "val", "2.1*cos(0.2)"),
                q("\\mathrm{Im}(z_1)", "val", "2.1*sin(0.2)"),
                q("|z_2|", "val", "0.75"),
                q("\\arg(z_2)", "arg", "-0.4"),
                q("\\mathrm{Re}(z_2)", "val", "0.75*cos(0.4)"),
                q("\\mathrm{Im}(z_2)", "val", "-0.75*sin(0.4)"),
                q("z_1 z_2", "expo", "1.575*e^(-0.2j)"),
                q("\\frac{z_1}{z_2}", "expo", "2.8*e^(0.6j)"),
                q("z_1^2", "expo", "4.41*e^(0.4j)"),
                q("z_2^2", "expo", "0.5625*e^(-0.8j)"),
                q("z_1^2 z_2^2", "expo", "2.480625*e^(-0.4j)")
            ]
        },
        {
            title: "Exercice 4",
            text: "Calculer, en donnant le résultat sous forme cartésienne :",
            formula: "z = (1+e^{j}+e^{2j}+e^{3j})(1-e^{j})",
            questions: [q("z", "cart", "1 - cos(4) - j*sin(4)")]
        },
        {
            title: "Exercice 5",
            text: "Déterminer le module et l'argument des nombres suivants.",
            questions: [
                q("a)\\; \\left|\\frac{e^{j\\pi/7}}{1-j}\\right|", "val", "1/sqrt(2)"),
                q("a)\\; \\arg\\frac{e^{j\\pi/7}}{1-j}", "arg", "11*pi/28"),
                q("b)\\; \\left|\\frac{j}{6e^{j}}\\right|", "val", "1/6"),
                q("b)\\; \\arg\\frac{j}{6e^{j}}", "arg", "pi/2 - 1")
            ]
        },
        {
            title: "Exercice 6",
            text: "Donner les formes cartésiennes, puis calculer la puissance.",
            formula: "z_1=e^{j163\\pi} \\quad z_2=e^{j\\frac{\\pi}{3}}-e^{j\\frac{\\pi}{4}} \\quad z_3=\\frac{(-1-\\sqrt{3})+j(-1+\\sqrt{3})}{1+j}",
            questions: [
                q("a)\\; z_1", "cart", "-1"),
                q("a)\\; z_2", "cart", "(1/2 - sqrt(2)/2) + j*(sqrt(3)/2 - sqrt(2)/2)"),
                q("a)\\; z_3", "cart", "-1 + j*sqrt(3)"),
                q("b)\\; z_3^9", "cart", "512")
            ]
        },
        {
            title: "Exercice 7",
            text: "Calculer l'argument principal, dans ]−π, π], de chacun des nombres suivants :",
            note: "Le corrigé PDF donne pour le c) « −5π/3 + 3 ln 3 », ce qui est faux : (√3j − 1)³ = 8, donc arg z = −3π/4 − 3π/4 = −3π/2, soit π/2.",
            questions: [
                q("a)\\; z=\\frac{-3e^{j}}{j-1}", "argp", "1 + pi/4"),
                q("b)\\; z=\\frac{(1-j)^2(5+2j)^3}{j}", "argp", "-pi + 3*arctan(2/5)"),
                q("c)\\; z=\\frac{7e^{-j\\frac{3\\pi}{4}}(\\sqrt{3}j-1)^3}{-j^3(1+j)}", "argp", "pi/2")
            ]
        },
        {
            title: "Exercice 8",
            text: "Mettre z sous forme exponentielle puis calculer la puissance.",
            formula: "z = 6-8j",
            questions: [
                q("z", "expo", "10*e^(-j*arctan(4/3))"),
                q("z^6", "expo", "10^6*e^(-j*6*arctan(4/3))")
            ]
        },
        {
            title: "Exercice 9",
            text: "Circuit RLC série, avec ω, R, L, C strictement positifs. Calculer le module, l'argument et ses limites.",
            formula: "H(\\omega)=\\frac{R}{R+j\\omega L+\\frac{1}{j\\omega C}}",
            questions: [
                q("a)\\; |H(\\omega)|", "val", "R/sqrt(R^2 + (w*L - 1/(w*C))^2)", circuit),
                q("a)\\; \\arg H(\\omega)", "arg", "-arctan(w*L/R - 1/(w*R*C))", circuit),
                q("b)\\; \\lim_{\\omega\\to 0}\\arg H", "arg", "pi/2"),
                q("b)\\; \\lim_{\\omega\\to\\infty}\\arg H", "arg", "-pi/2")
            ]
        },
        {
            title: "Exercice 10",
            text: "Avec E0, ω, R, L, C > 0, calculer le module et l'argument φ(ω).",
            formula: "F(\\omega)=\\frac{E_0}{\\frac{1}{C}-\\omega^2L+j\\omega R}",
            note: "La formule en arctan n'est valable que pour ω < 1/√(LC) (c'est là que la réponse est testée). Au-delà, il faut retrancher π.",
            solution: "b) φ(ω) décroît de 0 vers −π et vaut −π/2 quand ω = 1/√(LC).",
            graphs: [{ title: "φ(ω) pour R = L = C = 1", f: (w) => -Math.atan2(w, 1 - w * w) }],
            questions: [
                q("a)\\; |F(\\omega)|", "val", "E0/sqrt((1/C - w^2*L)^2 + (w*R)^2)", belowResonance),
                q("a)\\; \\varphi(\\omega)", "arg", "-arctan(w*R*C/(1 - w^2*L*C))", belowResonance)
            ]
        },
        {
            title: "Exercice 11",
            text: "Pour ω ≥ 0, calculer r = |T(ω)| et ϕ = arg T(ω). Les graphes apparaissent avec la solution.",
            formula: "T(\\omega)=\\frac{1}{(1+j\\omega)^3}",
            graphs: [
                { title: "r(ω)", f: (w) => (1 + w * w) ** -1.5 },
                { title: "ϕ(ω)", f: (w) => -3 * Math.atan(w) }
            ],
            questions: [
                q("r", "val", "1/(1+w^2)^(3/2)", { w: [0.1, 4] }),
                q("\\phi", "arg", "-3*arctan(w)", { w: [0.1, 4] })
            ]
        },
        {
            title: "Exercice 12",
            text: "En raisonnant dans le plan de Gauss, écrire sous forme exponentielle.",
            questions: [
                q("a)\\; 1+e^{j\\varphi},\\; -\\pi<\\varphi<\\pi", "expo", "2*cos(phi/2)*e^(j*phi/2)", { phi: [-3, 3] }),
                q("b)\\; e^{j\\varphi}-1,\\; 0<\\varphi<\\pi", "expo", "2*sin(phi/2)*e^(j*(phi/2 + pi/2))", { phi: [0.1, 3] }),
                q("c)\\; e^{j\\alpha}+e^{j\\beta},\\; |\\alpha|,|\\beta|<\\tfrac{\\pi}{2}", "expo", "2*cos((alpha-beta)/2)*e^(j*(alpha+beta)/2)", { alpha: [-1.5, 1.5], beta: [-1.5, 1.5] })
            ]
        },
        {
            title: "Exercice 13",
            text: "Pour φ dans ]0, π[, calculer la forme exponentielle du nombre.",
            questions: [q("\\frac{e^{j\\varphi}}{1-e^{j2\\varphi}}", "expo", "1/(2*sin(phi))*e^(j*pi/2)", { phi: [0.1, 3] })]
        }
    ];

    /* ---------- Correction ---------- */

    function check(question, input) {
        if (!input.trim()) return { ok: false, message: "" };
        const exponential = /exp|e\s*\^/.test(input);
        try {
            const ranges = Object.entries(question.variables || {});
            const trials = ranges.length ? 8 : 1;
            for (let trial = 0; trial < trials; trial++) {
                // Valeurs réparties dans l'intervalle, différentes pour chaque variable
                const values = Object.fromEntries(ranges.map(([name, [min, max]], i) =>
                    [name, min + (max - min) * (((trial + 1) * 0.618 + i * 0.317) % 1)]));
                const expected = evaluate(question.answer, values);
                const given = evaluate(input, values);
                let ok;
                if (question.type === "arg" || question.type === "argp") {
                    if (Math.abs(given.im) > 1e-9) return { ok: false, message: "Un argument est un nombre réel." };
                    const gap = given.re - expected.re;
                    ok = Math.abs(Math.atan2(Math.sin(gap), Math.cos(gap))) < 0.005;
                    if (ok && question.type === "argp" && Math.abs(gap) > 0.01) {
                        return { ok: false, message: "Bon angle, mais pas dans l'intervalle ]−π, π]." };
                    }
                } else {
                    ok = abs(sub(given, expected)) <= 0.002 * Math.max(1, abs(expected));
                }
                if (!ok) return { ok: false, message: "Faux" };
            }
        } catch (error) {
            return { ok: false, message: error.message };
        }
        if (question.type === "cart" && exponential) return { ok: false, message: "Bonne valeur, mais la forme cartésienne est demandée." };
        if (question.type === "expo" && !exponential) return { ok: false, message: "Bonne valeur, mais la forme exponentielle est demandée." };
        return { ok: true, message: "Juste" };
    }

    /* ---------- Affichage ---------- */

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function formula(tex, className = "formula") {
        const node = element("div", className);
        if (window.katex) window.katex.render(tex, node, { throwOnError: false });
        else node.textContent = tex;
        return node;
    }

    function graph({ title, f }) {
        const points = Array.from({ length: 121 }, (_, i) => [i / 30, f(i / 30)]);
        const ys = points.map(p => p[1]);
        const min = Math.min(0, ...ys), max = Math.max(0, ...ys);
        const px = (x) => 35 + x / 4 * 255;
        const py = (y) => 10 + (max - y) / (max - min) * 100;
        const figure = element("figure");
        figure.innerHTML = `<figcaption></figcaption><svg viewBox="0 0 300 135" class="graph">
            <path d="M35 ${py(0)}H290M35 10V110" stroke="#a0aec0" fill="none"/>
            <polyline points="${points.map(([x, y]) => `${px(x)},${py(y)}`).join(" ")}" stroke="#da291c" stroke-width="2" fill="none"/>
            <text x="2" y="14">${max.toFixed(1)}</text><text x="2" y="113">${min.toFixed(1)}</text>
            <text x="35" y="130">0</text><text x="270" y="130">ω = 4</text></svg>`;
        figure.querySelector("figcaption").textContent = title;
        return figure;
    }

    const HINTS = { cart: "a + j*b", expo: "r*e^(j*…)", val: "valeur", arg: "angle", argp: "angle" };

    // share(id, { text, checked }) est appelé en mode « à deux »
    function mount(container, share) {
        const storageKey = "serie11";
        const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
        const score = element("p", "score");
        const all = [];
        let remote = null;
        const refreshScore = () => {
            score.textContent = `Score : ${all.filter(item => item.ok).length} / ${all.length}`;
        };

        // Les anciennes sauvegardes ne contenaient que le texte
        const localEntry = (id) => typeof saved[id] === "string" ? { text: saved[id], checked: true } : saved[id];

        function display(item) {
            const { text = "", checked = false, by } = (remote ? remote[item.id] : localEntry(item.id)) || {};
            const signature = JSON.stringify([text, checked, remote && by]);
            if (signature === item.signature) return;
            item.signature = signature;
            if (item.input.value !== text) item.input.value = text;
            const result = checked ? check(item.question, text) : { ok: false, message: "" };
            item.ok = result.ok;
            const author = remote && by && text ? `Écrit par ${by}` : "";
            item.feedback.textContent = [result.message, author].filter(Boolean).join(" · ");
            item.feedback.classList.toggle("ok", result.ok);
        }

        function store(item, checked) {
            const entry = { text: item.input.value, checked };
            if (remote) {
                share(item.id, entry);
            } else {
                saved[item.id] = entry;
                localStorage.setItem(storageKey, JSON.stringify(saved));
                display(item);
                refreshScore();
            }
        }

        const sections = EXERCISES.map((exercise, e) => {
            const section = element("article", "exercise");
            section.append(element("h3", "", exercise.title), element("p", "", exercise.text));
            if (exercise.formula) section.append(formula(exercise.formula));
            const solution = element("div", "solution hidden");

            exercise.questions.forEach((question, i) => {
                const input = element("input");
                input.placeholder = HINTS[question.type];
                input.autocomplete = "off";
                input.autocapitalize = "off";
                input.spellcheck = false;
                const feedback = element("div", "feedback");
                const item = { id: `${e}-${i}`, question, input, feedback, ok: false };
                all.push(item);

                const verify = element("button", "btn-primary", "Corriger");
                verify.onclick = () => store(item, true);
                input.oninput = () => store(item, false);
                input.onkeydown = (event) => { if (event.key === "Enter") store(item, true); };

                const row = element("div", "row");
                row.append(input, verify);
                const block = element("div", "question");
                block.append(formula(question.label), row, feedback);
                section.append(block);

                const line = element("div", "solution-line");
                line.append(formula(question.label, ""), element("code", "", question.answer));
                solution.append(line);
            });

            if (exercise.solution) solution.append(element("p", "", exercise.solution));
            (exercise.graphs || []).forEach(g => solution.append(graph(g)));
            if (exercise.note) solution.append(element("p", "note", exercise.note));

            const toggle = element("button", "btn-quiet", "Voir la solution");
            toggle.onclick = () => {
                const hidden = solution.classList.toggle("hidden");
                toggle.textContent = hidden ? "Voir la solution" : "Cacher la solution";
            };
            section.append(toggle, solution);
            return section;
        });

        container.replaceChildren(score, ...sections);

        // null : mes réponses ; sinon les réponses partagées
        function show(shared) {
            remote = shared;
            all.forEach(display);
            refreshScore();
        }
        show(null);
        return { show };
    }

    return { EXERCISES, evaluate, check, mount };
})();
