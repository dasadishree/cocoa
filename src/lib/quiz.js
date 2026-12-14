/** @type {("A" | "B" | "C")[]} */
const resultKeys = ["A", "B", "C"];

/** @typedef {"A" | "B" | "C"} ResultKey*/
export const results = {
    A: {
        name: "pic1", 
        image: "/images/pic1.jpg"
    },
    B: {
        name: "pic2",
        image: "/images/pic2.jpg"
    }, 
    C: {
        name: "pic3",
        image: "/images/pic3.jpg"
    }
};

/** @type {{id: number, question: string, weight: number, answers: {label: ResultKey, text: string, result: ResultKey}[]}[]} */
export const questions = [
    {
        id: 1,
        question: "what's your favorite color?",
        weight: 3,
        answers: [
            { label: "A", text: "Pink/Purple Family", result: "A"},
            { label: "B", text: "Blue/Green Family", result: "B"},
            { label: "C", text: "Red/Orange/Yellow Family", result: "C"}
        ]
    },
    {  
        id: 2,
        question: "what do you like to do when free?",
        weight: 3,
        answers: [
            { label: "A", text: "hang out with friends and go out somewhere, maybe the beach or the city", result: "A"},
            { label: "B", text: "be active and/or spend time in nature", result: "B"},
            { label: "C", text: "quality alone time & self care at home, maybe with a book or movie or something", result: "C"}
        ]
    },
    {
        id: 3,
        question: "what's your favorite dessert?",
        weight: 1,
        answers: [
            { label: "A", text: "cupcakes", result: "A"},
            { label: "B", text: "cake", result: "B"},
            { label: "C", text: "boba", result: "C"}
        ]
    },
    {
        id: 4,
        question: "what's your favorite animal?",
        weight: 1,
        answers: [
            { label: "A", text: "can't pick, love all animals", result: "A"},
            { label: "B", text: "cats", result: "B"},
            { label: "C", text: "dogs", result: "C"},
        ]
    },
    {
        id: 5,
        question: "what is your most used app (from these options)",
        weight: 2,
        answers: [
            { label: "A", text: "instagram", result: "A"},
            { label: "B", text: "tiktok", result: "B"},
            { label: "C", text: "spotify", result: "C"}
        ]
    }
];

/**
 * 
 * @param {Record<number, "A" | "B" | "C" | undefined>} answers 
 */
export function calculateResult(answers){
    const counts = { A: 0, B: 0, C: 0};
    const points = { A: 0, B: 0, C: 0};
    
    for(const question of questions){
        const answer = answers[question.id];
        if(!answer) continue;
        const selectedAnswer=question.answers.find(
            option => option.label === answer
        );
        if(!selectedAnswer) continue;
        const result = selectedAnswer.result;
        counts[result] += 1;
        points[result] += question.weight;
    }
    const highestCount = Math.max(...Object.values(counts));

    const tiedResults = resultKeys.filter(
        key => counts[key] === highestCount
    );

    const highestPoints = Math.max(
        ...tiedResults.map(key => points[key])
    );
    
    const winners = tiedResults.filter(
        key => points[key] === highestPoints
    );

    const winner = winners[Math.floor(Math.random() * winners.length)];
    return results[winner];
}