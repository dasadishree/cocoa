<script>
    import './page.css';
    let started = false;

    function startQuiz() {
        started = true;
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
    {:else}
        <section class="quiz">
            <p class="eyebrow">question {currentQuestion + 1} out of 5</p>
            <h2>let's start!!!</h2>
            <p>can i guess what pins ur interest</p>
        </section>
    {/if}
</main>