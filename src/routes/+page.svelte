<script>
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
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"/>
</svelte:head>

<main>
    {#if !started}
        <section class="hero">
            <p class="eyebrow">if you were a pinterest picture, which would you be?</p>
            
            <h1>
                SO, WHICH PIC<br/>
                <span>ARE YOU?</span>
            </h1>

            <p class="description">
                answer these 8 questions
                and let me decide which
                pinterest picture suits your personality!
            </p>

            <button onclick={startQuiz}>
                let's go! <span>↗</span>
            </button>
        </section>
    {:else}
        <section class="quiz">
            <p class="eyebrow">question 1 out of 8</p>
            <h2>let's start!!!</h2>
            <p>can i guess what pins ur interest</p>
        </section>
    {/if}
</main>

<style>
    :global(*){
        box-sizing: border-box;
    }

    :global(body){
        margin: 0;
    }

    main{
        min-height: 100vh;
        padding: 7vh 5%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #49252e;
        font-family: "Instrument Sans", sans-serif;
        background: 
            radial-gradient(ellipse at 80% 15%, #ffb69e 0%, transparent 36%),
            radial-gradient(ellipse at 10% 85%, #f6a6bc 0%, transparent 40%),
            #fff0e8;
        overflow: hidden;
        position: relative;
    }

    main::before{
        content: "";
        position: absolute;
        inset: -50%;
        background: repeating-conic-gradient(
            from 8deg at 50% 50%,
            #ffb9a6 0deg 12deg,
            #ffd9c9 12deg 24deg
        );
        opacity: 0.16;
        pointer-events: none;
        mask-image: radial-gradient(ellipse, black 0%, transparent 75%);
    }

    .hero{
        position: relative;
        width: 100%;
        max-width: 1250px;
        margin: 0 auto;
        text-align: center;
    }
    .eyebrow{
        font-size: 15px;
        font-weight: 500;
        color: #a45d62;
        margin-bottom: 35px;
    }
    h1{
        font-family: "Archivo Black", sans-serif;
        font-size: clamp(65px, 10.5vw, 145px);
        line-height: 0.95;
        letter-spacing: -5px;
        font-weight: 600;
        margin: 0;
    }
    h1 span{
        display: block;
        color: #e85b3f;
        margin-top: 8px;
    }
    .description{
        max-width: 440px;
        margin: 38px auto 28px;
        font-size: 19px;
        line-height: 1.6;
        color: #80565a;
    }
    button{
        background: #ed7058;
        color: white;
        border: none;
        border-radius: 5px;
        padding: 17px 38px;
        font-family: "Instrument Sans", sans-serif;
        font-size: 17px;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.2s, transform 0.2s;
    }
    button span{
        display: inline-block;
        margin-left: 12px;
        transition: transform 0.2s;
    }
    button:hover{
        background: #d95745;
        transform: translateY(-3px);
    }
    button:hover span{
        transform: translate(3px, -3px);
    }
    .quiz{
        position: relative;
        text-align: left;
        width: 100%;
        max-width: 800px;
    }
    h2{
        font-size: clamp(48px, 8vw, 80px);
        letter-spacing: -4px;
        margin: 0 0 15px;
    }
</style>