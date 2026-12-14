<script>
    import './page.css';
    import {questions, calculateResult } from '#lib/quiz.js';

    let started = $state(false);
    let currentQuestion=$state(0);
    let answers=$state({});
    let finished=$state(false);
    let result=$state(null);
    function startQuiz(){
        started=true;
    }
    function chooseAnswer(label){
        const updatedAnswers = {
            ...answers,
            [questions[currentQuestion].id]: label
        };
        answers=updatedAnswers;
        if(currentQuestion === questions.length - 1){
            result = calculateResult(updatedAnswers);
            finished = true;
        } else{
            currentQuestion += 1;
        }
    }
</script>

<svelte:head>
    <title>The Personality Department</title>
    <meta name="description" content="personality test!!"/>
    <link rel="preconnect" href="https://fonts.googleapis.com"/>
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous"/>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Archivo+Black&display=swap" rel="stylesheet" />
</svelte:head>

<main>
    {#if !started}
        <section class="hero">            
            <h1>
                WHICH PINTEREST PIC<br/>
                <span>ARE YOU?</span>
            </h1>

            <p class="description">
                answer these 5 questions
                and let me decide which
                pinterest picture suits your personality!
            </p>

            <button onclick={startQuiz}>
                let's go! <span>↗</span>
            </button>
        </section>

    {:else if !finished}
        <section class="quiz">
            <p class="eyebrow">question {currentQuestion + 1} out of {questions.length}</p>
            <h1>{questions[currentQuestion].question}</h1>

            <div class="answers-options">
                {#each questions[currentQuestion].answers as option}
                    <button
                        class="answer-button"
                        onclick={() => chooseAnswer(option.label)}
                    >
                        {option.text}
                    </button>
                {/each}
            </div>
        </section>

    {:else}
        <section class="result">
            <h1>YOUR IMAGE IS:</h1>
            <img
                class="result-image"
                src={result.image}
                alt="your personality quiz result"
            />
        </section>
    {/if}
</main>