<script setup>
import HeroEditorial from '../components/home/HeroEditorial.vue'
import FeaturedCollections from '../components/home/FeaturedCollections.vue'
import CategoryGrid from '../components/home/CategoryGrid.vue'
import PromoBanner from '../components/home/PromoBanner.vue'
import ProductRail from '../components/home/ProductRail.vue'
import BrandStory from '../components/home/BrandStory.vue'
import NewsletterSignup from '../components/home/NewsletterSignup.vue'
import ProductGrid from '../components/product/ProductGrid.vue'
import SectionHeading from '../components/ui/SectionHeading.vue'
import { bestSellers, newArrivals, trending } from '../data/catalog'
</script>

<template>
  <div>
    <HeroEditorial />
    <FeaturedCollections />

    <section class="container-x py-16 lg:py-24" aria-label="New arrivals">
      <SectionHeading eyebrow="Just landed" title="New arrivals" :to="{ name: 'shop', query: { sort: 'newest' } }" />
      <ProductGrid :products="newArrivals" :badge="(p, i) => (i < 4 ? 'New' : '')" />
    </section>

    <CategoryGrid />

    <section class="container-x py-16 lg:py-24" aria-label="Best sellers">
      <SectionHeading eyebrow="Most loved" title="Best sellers" to="/shop" demo="Demo ranking · no sales data" />
      <ProductGrid :products="bestSellers" />
    </section>

    <PromoBanner />

    <section class="container-x overflow-hidden py-16 lg:py-24" aria-label="Trending sneakers">
      <SectionHeading eyebrow="Right now" title="Trending sneakers" :to="{ name: 'shop', query: { cat: 'running,chunky' } }" demo="Demo curation" />
      <ProductRail :products="trending" label="Trending sneakers" />
    </section>

    <BrandStory />
    <NewsletterSignup />
  </div>
</template>
