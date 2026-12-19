<script>
    import { onMount } from "svelte";
    import { createLife, STEPS, SETTLED } from "./lib/life.js";
    import ProjectSpinner from "./lib/ProjectSpinner.svelte";

    import { en } from "./i18n.js";

    let { t = en } = $props();
    const sections = t.sections;
    const HOLD = 55, SWAP = 95;
    const duration = SWAP + HOLD;
    const SCROLL = (sections.length + 1) * duration;
    const clamp = v => Math.max(0, Math.min(1, v));

    let life, sequence;
    let scrolled = $state(0), reduced = $state(false), portrait = $state(false);
    let generation = $state(0), tick = $state(0);
    const boxes = $derived(sections.map((_, k) => {
        if (reduced) return 1;
        const elapsed = scrolled - (k + 1) * duration;
        const enter = clamp((elapsed - 55) / 40);
        return k === sections.length - 1 ? enter : enter * clamp((duration + 28 - elapsed) / 28);
    }));

    onMount(() => {
        const mq = matchMedia("(prefers-reduced-motion: reduce)");
        let render, raf, opened = false;
        const start = performance.now();
        function update() {
            reduced = mq.matches;
            portrait = life.clientWidth < life.clientHeight;
            scrolled = Math.min(SCROLL, Math.max(0, -sequence.getBoundingClientRect().top * 100 / innerHeight));
            if (reduced || scrolled > 0) opened = true;
            if (reduced) return;
            render ??= createLife(life, t);
            if (opened) {
                const scene = Math.floor(scrolled / duration);
                const offset = scrolled % duration;
                const step = SETTLED * clamp(offset / SWAP)
                    + (STEPS - SETTLED) * clamp((offset - SWAP) / HOLD);
                generation = Math.round(STEPS * (1 + scene) + step);
            } else {
                generation = Math.round(STEPS * clamp((performance.now() - start) / 2400));
                opened = generation === STEPS;
            }
            render(generation);
        }
        function animate() {
            update();
            if (!opened) raf = requestAnimationFrame(animate);
        }
        function resize() {
            render = null;
            update();
        }
        animate();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", resize);
        mq.addEventListener("change", resize);
        const slides = setInterval(() => reduced || tick++, 3000);
        return () => {
            cancelAnimationFrame(raf);
            clearInterval(slides);
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", resize);
            mq.removeEventListener("change", resize);
        };
    });

    let title = $state("Matthieu Fuller");

    const comeback = [
        "Come back....",
        "I miss you...",
        "Where did you go??",
        "Matthieu Fuller is so cool",
        "Made you look lol",
        "dont leave!!",
        "please done close me",
        "come back soon!",
        "refresh, help my GA4 metrics",
        "HIRE ME",
    ];

    let trigger = true;
    function handleVisibilityChange(e) {
        if (document.hidden) {
            trigger = false;
            title = comeback[Math.floor(Math.random() * comeback.length)];
        } else {
            trigger = true;
            revert();
        }
    }

    const characterList = [".", ",", "_", "-", "*", "/", "?", "$", "%", "&"];

    function revert() {
        title = "Matthieu Fuller";

        for (let i = 0; i < title.length; i++) {
            replaceAt(
                title,
                i,
                characterList[Math.floor(Math.random() * characterList.length)],
            );
            scramble(i, "Matthieu Fuller");
        }
    }

    function scramble(index, auth) {
        if (!trigger) return;
        title = replaceAt(
            title,
            index,
            characterList[Math.floor(Math.random() * characterList.length)],
        );


        if (Math.random() > 0.15) {
            setTimeout(() => {
                scramble(index, auth);
            }, 50);
        } else {
            title = replaceAt(title, index, auth[index])
        }
    }

    function replaceAt(str, index, replacement) {
        if (index < 0 || index >= str.length) return str; // Bounds check
        return str.slice(0, index) + replacement + str.slice(index + 1);
    }
</script>

<svelte:document onvisibilitychange={handleVisibilityChange} />

<svelte:head>
    <title>{title}</title>
</svelte:head>

<main>
    <section
        class="sequence"
        bind:this={sequence}
        aria-label={t.introLabel}
        style:height={reduced ? null : `${SCROLL + 100}vh`}
    >
        <div class="stage">
            <canvas class="life" bind:this={life} aria-hidden="true"></canvas>
            <div class="hero">
                <div class="identity" inert={!reduced && scrolled > 0}
                    style:opacity={reduced ? 1 : clamp((generation - 51) / 10) * clamp(1 - scrolled / 9)}>
                    <h1>Matthieu Fuller</h1>
                    <div class="bio">{@html t.headerDesc}</div>
                </div>
            </div>
            <p class="statement">{t.leadLabel} {sections[0].word}</p>
            {#each sections as { heading, body, media }, k}
                <div
                    class="intro"
                    class:portrait
                    style:opacity={boxes[k]}
                    style:visibility={boxes[k] ? null : "hidden"}
                >
                    <h2><span>{sections[k].word} / </span>{heading}</h2>
                    {#each body as text}<p>{@html text}</p>{/each}
                    {#if media?.length}
                        <figure class="media">
                            {#each media as { src, alt }, i}
                                {@const shown = i === tick % media.length}
                                <img
                                    {src}
                                    {alt}
                                    class:shown
                                    aria-hidden={!shown}
                                    loading="lazy"
                                />
                            {/each}
                        </figure>
                    {/if}
                </div>
            {/each}
        </div>
    </section>
    <section class="afterword" aria-labelledby="afterword-title">
        <h2 id="afterword-title">{t.afterTitle}</h2>
        <p>{t.afterBody}</p>
        <p>{@html t.afterResume}</p>
    </section>
    <ProjectSpinner {t} />
    <nav class="outro" aria-label={t.linksLabel}>
        <a href="mailto:sojscoder@gmail.com">Email</a>
        <a href="https://trussforum.org">{t.visitTruss}</a>
        <a href="https://signalor.app">{t.visitSignalor}</a>
        <a href="https://www.linkedin.com/in/matthieu-fuller">LinkedIn</a>
        <a href="https://github.com/sojs-coder">GitHub</a>
    </nav>
    <footer class="signoff">
        <p>{t.thanks}</p>
        <p class="sig">- Matthieu</p>
    </footer>
</main>

<style>
    :global(*) {
        box-sizing: border-box;
    }
    :global(html, body) {
        margin: 0;
        width: 100%;
        background: #f6f6f3;
        color: #111;
        font-family: "Cormorant Garamond", "Iowan Old Style", "Times New Roman", serif;
    }
    :global(body) { overflow-x: hidden; }
    .sequence { position: relative; }
    .stage {
        position: sticky;
        top: 0;
        height: 100vh;
        overflow: hidden;
    }
    .life, .hero {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
    }
    .bio {
        position: absolute;
        top: calc(50% + min(5vw, 9vh));
        width: 100%;
        text-align: center;
        font-size: clamp(1rem, 1.55vw, 1.5rem);
        color: #444;
    }
    .bio :global(a) {
        color: #111;
        text-underline-offset: 0.16em;
        text-decoration-color: #aaa;
    }
    @media (orientation: portrait) {
        .bio { top: calc(50% + 18vw); }
    }
    h1, .statement, .intro h2 span {
        position: absolute;
        clip-path: inset(50%);
        width: 1px;
        height: 1px;
        overflow: hidden;
    }
    .intro {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        left: 57%;
        right: 5%;
        max-width: 32rem;
        background: #f6f6f3;
        box-shadow: 0 0 40px 30px #f6f6f3;
    }
    .intro.portrait {
        top: 30%;
        transform: none;
        left: 1.5rem;
        right: 1.5rem;
        margin: auto;
    }
    @media (max-height: 650px) {
        .intro, .intro.portrait {
            max-height: 61vh;
            overflow-y: auto;
        }
    }
    .media {
        position: relative;
        margin: 1.5rem 0 0;
        aspect-ratio: 16 / 10;
        max-height: 32vh;
        overflow: hidden;
        border-radius: 4px;
        background: #e9e9e4;
    }
    .portrait .media {
        max-height: 24vh;
    }
    .media img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        opacity: 0;
        transition: opacity 0.8s ease;
    }
    .media img.shown {
        opacity: 1;
    }
    .intro h2 {
        margin: 0 0 1.25rem;
        font-size: clamp(2rem, 3.6vw, 3.4rem);
        font-weight: 400;
        letter-spacing: -0.03em;
        line-height: 1;
    }
    .intro p {
        margin: 0 0 1rem;
        font-size: clamp(1.05rem, 1.35vw, 1.3rem);
        line-height: 1.55;
        color: #444;
    }
    .intro p :global(a) {
        color: #111;
        text-decoration-color: #bbb;
        text-underline-offset: 0.15em;
    }
    .intro p :global(a:hover),
    .intro p :global(a:focus-visible) {
        text-decoration-color: currentColor;
    }
    .afterword {
        max-width: 45rem;
        margin: 0 auto;
        padding: clamp(6rem, 12vw, 10rem) 1.5rem;
    }
    .afterword h2 {
        margin: 0 0 1.25rem;
        font-size: clamp(2rem, 3.6vw, 3.4rem);
        font-weight: 400;
        letter-spacing: -0.03em;
        line-height: 1;
    }
    .afterword p {
        margin: 0 0 1rem;
        font-size: clamp(1.05rem, 1.35vw, 1.3rem);
        line-height: 1.55;
        color: #444;
    }
    .afterword :global(a) {
        color: #111;
        text-decoration-color: #bbb;
        text-underline-offset: 0.15em;
    }
    .afterword :global(a):hover,
    .afterword :global(a):focus-visible {
        text-decoration-color: currentColor;
    }
    .outro {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: clamp(0.5rem, 2vw, 1.5rem);
        padding: 4rem 1.5rem;
        max-width: 45rem;
        margin: 0 auto;
    }
    .outro a {
        width: fit-content;
        font-size: clamp(2.4rem, 6vw, 5rem);
        line-height: 1.05;
        letter-spacing: -0.035em;
        color: #111;
        text-decoration-color: #bbb;
        text-decoration-thickness: 0.04em;
        text-underline-offset: 0.12em;
    }
    .outro a:hover,
    .outro a:focus-visible {
        text-decoration-color: currentColor;
    }
    .signoff {
        max-width: 45rem;
        margin: 0 auto;
        padding: 0 1.5rem 4rem;
        font-size: clamp(1.05rem, 1.35vw, 1.3rem);
        color: #444;
    }
    .signoff p {
        margin: 0;
    }
    .signoff .sig {
        margin-top: 0.25rem;
        font-style: italic;
    }
    @media (prefers-reduced-motion: reduce) {
        .sequence {
            height: auto;
        }
        .stage {
            position: relative;
            height: auto;
            overflow: visible;
        }
        .hero {
            height: 100vh;
            position: relative;
            display: grid;
            place-items: center;
            text-align: center;
        }
        h1, .statement, .intro h2 span {
            position: static;
            clip-path: none;
            width: auto;
            height: auto;
            overflow: visible;
        }
        .statement { text-align: center; padding: 3rem; }
        .life { display: none; }
        .bio { position: static; }
        .intro, .intro.portrait {
            position: static;
            max-height: none;
            margin: 0 auto;
            padding: 0 1.5rem 4rem;
            transform: none;
        }
        .media img { transition: none; }
    }
</style>
