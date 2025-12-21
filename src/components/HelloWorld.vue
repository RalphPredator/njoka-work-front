<script setup>
const features = [
  {
    title: 'Facturation Intelligente',
    icon: '📄',
    desc: 'Gérez vos devis et factures en quelques secondes.',
  },
  { title: 'Gestion de Projet', icon: '📅', desc: 'Suivez vos tâches et délais en temps réel.' },
  {
    title: 'Rapports Financiers',
    icon: '📊',
    desc: 'Visualisez vos revenus et dépenses en un clin d’œil.',
  },
]
</script>

<template>
  <header class="container mx-auto px-6 py-16 md:py-24 flex flex-col md:flex-row items-center">
    <div class="md:w-1/2 space-y-6">
      <h1 class="text-5xl md:text-6xl font-extrabold leading-tight text-slate-900">
        Gérez votre business <span class="text-indigo-600">sans stress</span>, de n'importe où
      </h1>
      <p class="text-lg text-gray-500 max-w-lg">
        La plateforme tout-en-un pour les PME : facturation, suivi de projets et gestion d'équipe.
        Simplifiez votre quotidien dès aujourd'hui.
      </p>
      <div class="flex flex-col sm:flex-row gap-4">
        <button
          class="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-lg hover:bg-indigo-700 transition"
        >
          Commencer gratuitement
        </button>
        <button
          class="border border-gray-200 text-gray-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-50 transition"
        >
          Voir la démo
        </button>
      </div>
      <p class="text-sm text-gray-400">Déjà utilisé par +500 entreprises locales</p>
    </div>

    <div class="md:w-1/2 mt-12 md:mt-0 relative">
      <div class="bg-indigo-100 rounded-3xl p-8 transform rotate-3 shadow-2xl">
        <img
          src="https://placehold.co/600x400/indigo/white?text=Dashboard+Visual"
          alt="Interface NjokaWork"
          class="rounded-xl shadow-sm -rotate-3 hover:rotate-0 transition duration-500"
        />
      </div>
    </div>
  </header>

  <section class="bg-slate-50 py-20">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-12">Fonctionnalités Clés</h2>
      <div class="grid md:grid-cols-3 gap-8">
        <div
          v-for="f in features"
          :key="f.title"
          class="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100"
        >
          <div class="text-4xl mb-4">{{ f.icon }}</div>
          <h3 class="text-xl font-bold mb-2">{{ f.title }}</h3>
          <p class="text-gray-500">{{ f.desc }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="py-20 container mx-auto px-6 text-center">
    <div class="max-w-3xl mx-auto bg-indigo-600 rounded-3xl p-10 text-white">
      <p class="text-2xl italic font-light mb-6">
        "Depuis que j'utilise NjokaWork, j'ai réduit mon temps administratif de moitié. C'est
        l'outil qui manquait à mon entreprise."
      </p>
      <div class="flex items-center justify-center gap-4">
        <div class="w-12 h-12 bg-white rounded-full"></div>
        <div class="text-left">
          <p class="font-bold">Marc D.</p>
          <p class="text-indigo-200 text-sm">Entrepreneur</p>
        </div>
      </div>
    </div>
  </section>
</template>
