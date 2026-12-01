// Page d'entraînement au C : éditeur, compilateur en ligne, correction et suivi quotidien
window.Programmation = (() => {
    // Compiler Explorer (godbolt.org) : le code est envoyé à ce service pour être exécuté
    const LANGUAGES = {
        c: {
            compiler: "cg142",
            args: "-std=c11 -Wall -Wextra -fdiagnostics-color=never -lm",
            course: () => CoursC,
            storage: "coursC2",
            converter: true,
            label: "Code C",
            inputHint: "Valeurs lues par scanf (pour « Exécuter »)",
            blockStart: "{",
            template: `#include <stdio.h>

int main(void) {

    return 0;
}`,
            // Aide en français pour les messages les plus fréquents
            tips: [
                [/expected ‘;’|expected ';'/, "Il manque probablement un point-virgule à la fin de la ligne précédente."],
                [/undeclared/, "Une variable est utilisée sans avoir été déclarée (vérifie aussi l'orthographe)."],
                [/implicit declaration/, "Une fonction n'est pas connue : il manque un #include ou sa déclaration avant main."],
                [/expects argument of type/, "Le format (%d, %lf, %s) ne correspond pas au type. Avec scanf, vérifie le &."],
                [/expected ‘\}’|expected declaration or statement at end/, "Il manque une accolade fermante."],
                [/undefined reference to .main/, "La fonction main est absente."],
                [/uninitialized/, "Une variable est lue avant d'avoir reçu une valeur."]
            ]
        },
        python: {
            compiler: "python313",
            args: "",
            course: () => CoursPython,
            storage: "coursPython",
            label: "Code Python",
            inputHint: "Valeurs lues par input(), une par ligne (pour « Exécuter »)",
            blockStart: ":",
            template: "# Écris ton programme ici\n",
            tips: [
                [/IndentationError|TabError/, "Problème d'indentation : utilise 4 espaces après chaque ligne finissant par « : »."],
                [/SyntaxError/, "Erreur d'écriture : vérifie les deux-points, parenthèses et guillemets."],
                [/NameError/, "Un nom n'existe pas : variable non définie ou faute d'orthographe."],
                [/TypeError/, "Types incompatibles, par exemple du texte additionné à un nombre. Pense à int()."],
                [/ValueError/, "Conversion impossible : vérifie int(input()) et ce que contient la ligne lue."],
                [/ZeroDivisionError/, "Division par zéro."],
                [/IndexError/, "Position en dehors de la liste ou du texte."],
                [/EOFError/, "input() est appelé plus de fois qu'il n'y a de lignes saisies."]
            ]
        }
    };
    const clean = (lines) => (lines || []).map(line => line.text).join("\n").replace(/\u001b\[[0-9;]*[mK]/g, "");
    const normalize = (text) => text.replace(/\r/g, "").split("\n").map(line => line.trimEnd()).join("\n").trimEnd();

    // Découpe « -s "Fin du cours" » en arguments
    const splitArgs = (text) => (text.match(/"[^"]*"|\S+/g) || []).map(part => part.replace(/^"|"$/g, ""));
    const joinArgs = (args) => args.map(arg => /\s/.test(arg) ? `"${arg}"` : arg).join(" ");

    // Compare une réponse de quiz sans tenir compte de la présentation
    function sameAnswer(exercise, given) {
        const clean = (text) => {
            let value = String(text).trim();
            if (exercise.exact) return value;
            if (exercise.anyCase) value = value.toLowerCase();
            if (exercise.prefix) value = value.replace(/0x/gi, "");
            return exercise.compact ? value.replace(/\s/g, "") : value.split(/[\s,;]+/).join(" ");
        };
        return clean(given) === clean(exercise.answer);
    }

    // Questions de conversion tirées au hasard
    function conversion() {
        const n = Math.floor(Math.random() * 256);
        const signed = n > 127 ? n - 256 : n;
        const bin = n.toString(2).padStart(8, "0"), hex = n.toString(16).toUpperCase().padStart(2, "0");
        const nibbles = `${bin.slice(0, 4)} ${bin.slice(4)}`;
        const number = (expected) => (text) => /^\s*-?\d+\s*$/.test(text) && Number(text) === expected;
        const digits = (expected) => (text) => text.replace(/\s|0x/gi, "").toUpperCase().padStart(expected.length, "0") === expected;
        const kinds = [
            [`${nibbles} en décimal non signé ?`, number(n), n],
            [`${nibbles} en hexadécimal ?`, digits(hex), hex],
            [`${n} en binaire sur 8 bits ?`, digits(bin), nibbles],
            [`${n} en hexadécimal ?`, digits(hex), hex],
            [`0x${hex} en binaire ?`, digits(bin), nibbles],
            [`0x${hex} en décimal non signé ?`, number(n), n],
            [`${nibbles} en décimal signé (complément à 2) ?`, number(signed), signed],
            [`${signed} en binaire, complément à 2 sur 8 bits ?`, digits(bin), nibbles]
        ];
        const [question, check, answer] = kinds[Math.floor(Math.random() * kinds.length)];
        return { question, check, answer };
    }

    async function run(source, stdin, language = LANGUAGES.c, args = []) {
        const response = await fetch(`https://godbolt.org/api/compiler/${language.compiler}/compile`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
                source,
                options: {
                    userArguments: language.args,
                    compilerOptions: { executorRequest: true },
                    filters: { execute: true },
                    executeParameters: { stdin, args }
                }
            })
        });
        if (!response.ok) throw new Error(`Le compilateur a répondu ${response.status}.`);
        const result = await response.json();
        const build = result.buildResult || {};
        return {
            compiled: result.didExecute,
            messages: clean(build.stderr),
            output: clean(result.stdout),
            errors: clean(result.stderr),
            code: result.code,
            timedOut: result.timedOut
        };
    }

    function explain(result, language) {
        const text = `${result.messages}\n${result.errors}`;
        const tips = language.tips.filter(([pattern]) => pattern.test(text)).map(([, tip]) => `Aide : ${tip}`);
        if (!result.compiled) return [`Erreur de compilation :\n${result.messages}`, ...tips].join("\n");
        const parts = [];
        if (result.messages) parts.push(`Avertissements :\n${result.messages}`);
        if (result.timedOut) parts.push("Temps dépassé : une boucle ne s'arrête probablement jamais.");
        else if (result.code === 139) parts.push("Erreur mémoire : indice hors du tableau, pointeur invalide ou & oublié dans scanf.");
        parts.push(`Sortie :\n${result.output || "(rien)"}`);
        if (result.errors) parts.push(result.errors);
        parts.push(...tips);
        return parts.join("\n\n");
    }

    /* ---------- Progression ---------- */

    const day = (date = new Date()) =>
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

    // Nombre de jours d'affilée, en comptant jusqu'à aujourd'hui ou hier
    function streak(days) {
        const date = new Date();
        if (!days.includes(day(date))) date.setDate(date.getDate() - 1);
        let count = 0;
        while (days.includes(day(date))) {
            count++;
            date.setDate(date.getDate() - 1);
        }
        return count;
    }

    function element(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function mount(container, name = "c") {
        const language = LANGUAGES[name];
        const { CHAPTERS } = language.course();
        const saved = { code: {}, solved: {}, days: [], ...JSON.parse(localStorage.getItem(language.storage) || "{}") };
        const save = () => localStorage.setItem(language.storage, JSON.stringify(saved));
        const list = CHAPTERS.flatMap((chapter, c) =>
            chapter.exercises.map((exercise, e) => ({ ...exercise, id: `${c + 1}.${e + 1}`, chapter })));
        let current = null;     // null = essai libre

        const status = element("p", "score");
        const progress = element("progress", "progress");
        progress.max = list.length;

        const select = element("select");
        const free = new Option("Essai libre", "libre");
        select.add(free);
        const options = new Map();
        CHAPTERS.forEach(chapter => {
            const group = element("optgroup");
            group.label = chapter.title;
            list.filter(item => item.chapter === chapter).forEach(item => {
                const option = new Option("", item.id);
                options.set(item.id, option);
                group.append(option);
            });
            select.append(group);
        });

        const button = (label, className, onClick) => {
            const node = element("button", className, label);
            node.onclick = onClick;
            return node;
        };
        const row = (...nodes) => {
            const node = element("div", "row center");
            node.append(...nodes);
            return node;
        };

        const today = button("Exercice du jour", "btn-primary", () => open(list.find(item => !saved.solved[item.id])?.id || "libre"));
        const task = element("div", "task");
        const panel = element("pre", "panel hidden");

        const editor = element("textarea", "editor");
        editor.spellcheck = false;
        editor.autocapitalize = "off";
        editor.setAttribute("aria-label", language.label);

        const stdin = element("textarea", "stdin");
        stdin.placeholder = language.inputHint;
        stdin.spellcheck = false;
        const args = element("input");
        args.placeholder = "Arguments de la ligne de commande (facultatif)";
        args.autocapitalize = "off";
        args.spellcheck = false;
        const answer = element("textarea", "stdin");
        answer.placeholder = "Ta réponse";
        answer.spellcheck = false;
        answer.autocapitalize = "off";
        const output = element("pre", "console hidden");

        const show = (text, good) => {
            output.textContent = text;
            output.classList.remove("hidden");
            output.classList.toggle("good", Boolean(good));
        };

        function openPanel(text) {
            const same = panel.textContent === text && !panel.classList.contains("hidden");
            panel.textContent = text;
            panel.classList.toggle("hidden", same);
        }

        const lesson = button("Cours", "btn-quiet", () => openPanel(current.chapter.lesson));
        const hint = button("Indice", "btn-quiet", () => openPanel(`Indice : ${current.hint}`));
        const solution = button("Solution", "btn-quiet", () => {
            if (!saved.solved[current.id] && !confirm("Afficher la solution ? Essaie d'abord avec l'indice.")) return;
            const shown = current.kind === "quiz" ? `Réponse : ${current.prefix || ""}${current.answer}` : current.solution;
            openPanel(`${shown}\n\nExplication : ${current.explain}`);
        });
        const help = row(lesson, hint, solution);

        const runButton = button("Exécuter", "btn-quiet", () => withCompiler(async () => {
            show(explain(await run(editor.value, stdin.value, language, splitArgs(args.value)), language));
        }));
        const checkButton = button("Vérifier", "btn-primary", () => withCompiler(check));
        const reset = button("Effacer mon code", "btn-quiet", () => {
            if (!confirm("Repartir du modèle de départ ?")) return;
            editor.value = current?.starter ?? language.template;
            delete saved.code[select.value];
            save();
        });

        async function withCompiler(action) {
            runButton.disabled = checkButton.disabled = true;
            show("Compilation en cours...");
            try {
                await action();
            } catch (error) {
                show(`Compilateur injoignable. Vérifie ta connexion et réessaie.\n${error.message}`);
            }
            runButton.disabled = checkButton.disabled = false;
        }

        function solved(exercise, message) {
            saved.solved[exercise.id] ||= day();
            if (!saved.days.includes(day())) saved.days.push(day());
            save();
            refresh();
            show(message, true);
        }

        async function check() {
            const exercise = current;
            if (exercise.kind === "quiz") {
                if (!sameAnswer(exercise, answer.value)) return show("Pas encore. Relis la question ou demande un indice.");
                return solved(exercise, `Juste ! ${exercise.explain}`);
            }
            const source = editor.value;
            for (const [i, test] of exercise.tests.entries()) {
                const result = await run(source, test.input, language, test.args || []);
                const expectedCode = test.code || 0;
                if (!result.compiled || result.timedOut || result.code !== expectedCode) {
                    const note = name === "c" && result.compiled
                        ? `\n\nTest ${i + 1} : le programme devait retourner ${expectedCode}, il a retourné ${result.code}.\nEntrée : ${test.input || "(aucune)"}\nArguments : ${joinArgs(test.args || []) || "(aucun)"}` : "";
                    return show(explain(result, language) + note);
                }
                if (normalize(result.output) !== normalize(test.output)) {
                    return show(`Test ${i + 1} / ${exercise.tests.length} raté.\n\nEntrée :\n${test.input || "(aucune)"}${test.args ? `\n\nArguments : ${joinArgs(test.args) || "(aucun)"}` : ""}\n\nAttendu :\n${test.output}\n\nObtenu :\n${result.output || "(rien)"}`);
                }
            }
            solved(exercise, `Bravo, les ${exercise.tests.length} test(s) passent !`);
        }

        function refresh() {
            const solved = list.filter(item => saved.solved[item.id]).length;
            const doneToday = saved.days.includes(day());
            status.textContent = `${solved} / ${list.length} exercices · ${streak(saved.days)} jour(s) d'affilée · ${doneToday ? "objectif du jour atteint" : "pas encore fait aujourd'hui"}`;
            progress.value = solved;
            list.forEach(item => {
                options.get(item.id).textContent = `${saved.solved[item.id] ? "✓ " : ""}${item.id} ${item.title}`;
            });
        }

        function open(id) {
            current = list.find(item => item.id === id) || null;
            select.value = current ? id : "libre";
            const isQuiz = current?.kind === "quiz";
            editor.value = saved.code[select.value] ?? current?.starter ?? language.template;
            const first = current?.tests?.[0];
            const example = !first ? "" : `\n\nExemple\n${first.args ? `Arguments : ${joinArgs(first.args) || "(aucun)"}` : `Entrée : ${first.input || "(aucune)"}`}\nSortie : ${first.output}`;
            task.textContent = current
                ? current.task + example
                : "Écris le programme que tu veux et clique sur Exécuter.";
            [editor, runButton, reset].forEach(node => node.classList.toggle("hidden", isQuiz));
            stdin.classList.toggle("hidden", isQuiz);
            args.classList.toggle("hidden", isQuiz || name !== "c");
            answer.classList.toggle("hidden", !isQuiz);
            answer.value = "";
            args.value = joinArgs(first?.args || []);
            panel.classList.add("hidden");
            output.classList.add("hidden");
            help.classList.toggle("hidden", !current);
            checkButton.classList.toggle("hidden", !current);
            stdin.value = first?.input || "";
        }

        editor.oninput = () => {
            saved.code[select.value] = editor.value;
            save();
        };
        // Tab indente, Entrée garde l'indentation
        editor.onkeydown = (event) => {
            const { selectionStart: start, selectionEnd: end, value } = editor;
            let text = null;
            if (event.key === "Tab" && !event.shiftKey) text = "    ";
            if (event.key === "Enter") {
                const line = value.slice(value.lastIndexOf("\n", start - 1) + 1, start);
                text = "\n" + line.match(/^ */)[0] + (line.trimEnd().endsWith(language.blockStart) ? "    " : "");
            }
            if (text === null) return;
            event.preventDefault();
            editor.setRangeText(text, start, end, "end");
            editor.oninput();
        };
        select.onchange = () => open(select.value);

        // Aide-mémoire, disponible aussi en essai libre
        const { REFERENCE } = language.course();
        const memo = element("pre", "panel hidden", REFERENCE || "");
        const top = row(today);
        if (REFERENCE) top.append(button("Aide-mémoire", "btn-quiet", () => memo.classList.toggle("hidden")));

        // Entraînement libre aux conversions
        if (language.converter) {
            const box = element("div", "converter stack hidden");
            const question = element("p", "status");
            const reply = element("input");
            reply.placeholder = "Réponse";
            reply.autocomplete = "off";
            const feedback = element("p", "status");
            let item = null, streakCount = 0;
            const next = () => {
                item = conversion();
                question.textContent = item.question;
                reply.value = "";
            };
            const verify = () => {
                if (!reply.value.trim()) return;
                const good = item.check(reply.value);
                streakCount = good ? streakCount + 1 : 0;
                feedback.textContent = good ? `Juste ! Série : ${streakCount}` : `Faux, la réponse était ${item.answer}.`;
                next();
            };
            reply.onkeydown = (event) => { if (event.key === "Enter") verify(); };
            box.append(question, reply, row(button("Valider", "btn-primary", verify)), feedback);
            top.append(button("Conversions", "btn-quiet", () => {
                box.classList.toggle("hidden");
                if (!item) next();
            }));
            // Placé sous les boutons une fois la page construite
            queueMicrotask(() => top.after(box));
        }

        container.classList.add("stack");
        container.replaceChildren(status, progress, top, memo, select, task, help, panel, answer, editor, args, stdin,
            row(runButton, checkButton, reset), output,
            element("p", "help", "Le code est exécuté en ligne par godbolt.org. N'y mets aucune information personnelle."));
        refresh();
        open(list.find(item => !saved.solved[item.id])?.id || "libre");
    }

    return { mount, run, normalize, sameAnswer, conversion, LANGUAGES };
})();
