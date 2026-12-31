<script setup lang="ts">
const { tensorpassSiteKey } = useRuntimeConfig().public
const { data: phrases } = await useFetch('/api/phrases')

const sections = computed(() => {
  const list = phrases.value ?? []
  return [...new Set(list.map(phrase => phrase.situation))].map(situation => ({
    situation,
    phrases: list.filter(phrase => phrase.situation === situation),
  }))
})

const suggestions = JSON.stringify(['How do I ask for the bill?', 'How do I tell the driver to stop?'])
const toolLabels = JSON.stringify({ search_phrases: 'Looking in the phrasebook' })

useHead({
  title: 'Urdu phrasebook',
  htmlAttrs: { lang: 'en' },
  meta: [{ name: 'description', content: 'Everyday Urdu phrases, with a chat that finds the right one for you.' }],
  script: [{
    src: 'https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.30/dist/aiconnect-elements.js',
    defer: true,
  }],
})
</script>

<template>
  <div class="page">
    <header>
      <h1>Urdu phrasebook</h1>
      <p>Everyday phrases for a first trip to Pakistan. Can't find one? Ask the chat.</p>
    </header>

    <main>
      <section v-for="section in sections" :key="section.situation">
        <h2>{{ section.situation }}</h2>
        <ul>
          <li v-for="phrase in section.phrases" :key="phrase.english">
            <div>
              <p class="english">{{ phrase.english }}</p>
              <p class="roman">{{ phrase.roman }}</p>
              <p v-if="phrase.note" class="note">{{ phrase.note }}</p>
            </div>
            <p class="urdu" lang="ur" dir="rtl">{{ phrase.urdu }}</p>
          </li>
        </ul>
      </section>
    </main>

    <aside aria-label="Ask the phrasebook">
      <aiconnect-chat
        variant="inline"
        mcp="/api/mcp"
        heading="Ask the phrasebook"
        placeholder="What do you want to say?"
        system="You help travellers with Urdu. Search the phrasebook before you answer. Give each phrase in Urdu script and roman Urdu, and say who it suits when the note says so. If the phrasebook does not have it, say so."
        :site-key="tensorpassSiteKey || undefined"
        :suggestions="suggestions"
        :tool-labels="toolLabels"
        credit
      />
    </aside>
  </div>
</template>
