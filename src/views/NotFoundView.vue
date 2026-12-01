<template>
  <div class="container-x flex flex-col items-center py-24 text-center">
    <p class="text-[6rem] font-bold leading-none text-line sm:text-[12rem]" aria-hidden="true">404</p>
    <h1 class="mt-2 text-4xl font-bold">Wrong turn.</h1>
    <p class="mt-3 max-w-md text-muted-ink">We couldn't find that page or style. It may have moved, or the link may be mistyped.</p>
    <div class="mt-8 flex flex-wrap justify-center gap-3">
      <RouterLink to="/shop" class="btn-primary">Shop all styles</RouterLink>
      <RouterLink to="/" class="btn-outline">Back home</RouterLink>
    </div>
  </div>
</template>
