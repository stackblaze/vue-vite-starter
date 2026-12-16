<template>
  <main class="page">
    <img class="logo" src="/logo.svg" alt="StackBlaze" width="76" height="76" />
    <div class="badge">Vue + Vite · live on StackBlaze</div>
    <h1>Your app is live.</h1>
    <p class="lead">Deployed on StackBlaze and served as static files over HTTPS.</p>
    <p class="hint">Click anywhere to celebrate.</p>
    <ol class="steps">
      <li>
        <span class="step-number">1</span>
        <h2>Edit</h2>
        <p>Open <code>src/App.vue</code> and make it yours.</p>
      </li>
      <li>
        <span class="step-number">2</span>
        <h2>Push</h2>
        <p>Push to GitHub. Every push redeploys the app.</p>
      </li>
      <li>
        <span class="step-number">3</span>
        <h2>Go live</h2>
        <p><a href="https://www.stackblaze.com/docs/build-deploy/static-sites/domains">Add your own domain</a>, with HTTPS.</p>
      </li>
    </ol>
    <nav class="links">
      <a href="https://www.stackblaze.com/docs/build-deploy/static-sites">Docs →</a>
      <a href="https://dashboard.stackblaze.com">Dashboard →</a>
    </nav>
  </main>
</template>
