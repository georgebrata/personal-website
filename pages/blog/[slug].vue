<template>
  <div v-if="article" class="px-4 mx-auto sm:px-6 xl:max-w-5xl xl:px-0 mt-10">
    <nav aria-label="breadcrumb">
      <section class="flex w-full flex-wrap items-center justify-between ">
        <ol class="flex items-center rounded-md bg-blue-gray-50 bg-opacity-60">
          <li class="flex cursor-pointer items-center font-sans text-sm font-normal leading-normal text-blue-gray-900 antialiased transition-colors duration-300">
            <a class="opacity-60" href="#">
              <NuxtLink to="/blog" class="text-dark-200">
                Blog
              </NuxtLink>
            </a>
            <span class="pointer-events-none mx-2 select-none font-sans text-sm font-normal leading-normal text-blue-gray-500 antialiased">
              /
            </span>
          </li>
          <li class="flex cursor-pointer items-center font-sans text-sm font-normal leading-normal text-blue-gray-900 antialiased transition-colors duration-300">
            <a href="" class="text-dark-500">
              {{ shorten(article.title) }}
            </a>
          </li>
        </ol>
        <p class="w-sm-full text-center font-bold my-5 text-indigo-500">
          {{ formatDate(article.date) }}
        </p>
      </section>
    </nav>
    <h1 class="text-4xl mt-10 text-gray-700 font-extrabold mb-10 text-center">
      {{ article.title }}
    </h1>
    <div v-if="article.readingTime" class="flex items-center font-medium mt-6 sm:mx-3 justify-center">
      Reading time: {{ article.readingTime }}
    </div>
    <div class="flex items-center font-medium mt-6 sm:mx-3 justify-center">
      <nuxt-img
        :src="siteMetadata.author_image"
        loading="lazy"
        alt=""
        class="mr-3 w-11 h-11 rounded-full bg-indigo-600 dark:bg-slate-800"
      />
      <div>
        <div class="text-slate-900 dark:text-slate-200">
          {{ siteMetadata.author }}
        </div>
        <a
          target="_blank"
          rel="noopener noreferrer"
          :href="siteMetadata.siteUrl"
          class="text-indigo-500 hover:text-indigo-600 dark:text-indigo-400"
        >
          @{{ siteMetadata.username }}
        </a>
      </div>
    </div>
    <img
      class="mx-auto w-4/5 my-10 rounded-md drop-shadow-sm"
      :src="article.image"
    />

    <ContentRenderer :value="article" class="nuxt-content prose min-w-full mx-auto" />
  </div>
</template>
<script>
import siteMetaInfo from "@/data/sitemetainfo";

export default {
  name: "BlogSlug",
  async setup() {
    const route = useRoute();
    const slug = String(route.params.slug || "");
    const articleData = useAsyncData(`article-${slug}`, () =>
      queryContent("articles", slug).findOne(),
    );

    useHead(() => ({
      title: articleData.data.value?.title,
      meta: [
        {
          key: "description",
          name: "description",
          content: articleData.data.value?.description || "",
        },
      ],
    }));

    await articleData;

    if (!articleData.data.value) {
      throw createError({
        statusCode: 404,
        statusMessage: "Article not found",
        fatal: true,
      });
    }

    return {
      article: articleData.data,
      siteMetadata: siteMetaInfo,
    };
  },
  methods: {
    /**
     * Converts a date string into a localized long format.
     * @param {string|Date} date - The date to format.
     * @returns {string} The formatted date string.
     */
    formatDate(date) {
      const options = { year: "numeric", month: "long", day: "numeric" };
      return new Date(date).toLocaleDateString("en", options);
    },
    /**
     * Truncates text to a maximum length and appends an ellipsis.
     * @param {string} text - The text to truncate.
     * @param {number} [maxLen=25] - The maximum length of the text.
     * @returns {string} The truncated text.
     */
    shorten(text, maxLen = 25) {
      if (!text) {
        return "";
      }
      return text.length > maxLen ? `${text.slice(0, maxLen)}...` : text;
    },
  },
};
</script>
<style scoped>
.nuxt-content :deep(h2) {
  font-weight: bold;
  font-size: 28px;
}
.nuxt-content :deep(h3) {
  font-weight: bold;
  font-size: 22px;
}
.nuxt-content :deep(p) {
  margin-bottom: 20px;
}
.nuxt-content :deep(pre.shiki) {
  background-color: #282a36;
  color: #f8f8f2;
  overflow-x: auto;
  border-radius: 0.5rem;
  padding: 1rem 1.25rem;
}
</style>
