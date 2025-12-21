<script setup>
import { ref } from 'vue'

const features = [
  {
    title: 'Facturation Intelligente',
    icon: '📄',
    desc: 'Gérez vos devis et factures avec un suivi automatique des impayés.',
  },
  {
    title: 'Gestion de Projet',
    icon: '📅',
    desc: 'Suivez vos tâches et collaborez avec votre équipe en temps réel.',
  },
  {
    title: 'Rapports Financiers',
    icon: '📊',
    desc: 'Visualisez votre santé financière grâce à des graphiques clairs.',
  },
  {
    title: 'Gestion de Trésorerie',
    icon: '💰',
    desc: 'Suivez vos flux de trésorerie en temps réel et anticipez vos besoins.',
  },
  {
    title: 'RH & Paie',
    icon: '👔',
    desc: 'Gérez vos employés, leurs contrats et générez des fiches de paie conformes.',
  },
  {
    title: 'Inventaire Live',
    icon: '📦',
    desc: 'Alertes de stock bas et suivi des mouvements de marchandises automatisé.',
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '0',
    features: ["Jusqu'à 3 clients", 'Factures illimitées', 'Support communautaire'],
    popular: false,
  },
  {
    name: 'Business',
    price: '15.000',
    features: ['Clients illimités', 'Gestion de stock', 'Rapports avancés', 'Support 24/7'],
    popular: true,
  },
  {
    name: 'Self-Hosted',
    price: 'Libre',
    features: [
      'Installation illimitée',
      'Code source complet',
      'Modifications libres',
      'Zéro abonnement',
    ],
    popular: false,
  },
]

const stats = [
  { label: 'Entreprises', value: '500+' },
  { label: 'Transactions/j', value: '10k' },
  { label: 'Contributeurs', value: '45' },
]

const faqs = ref([
  {
    q: "Est-ce vraiment gratuit si je l'héberge moi-même ?",
    a: "Oui, le code source est sous licence MIT. Vous pouvez l'installer sur votre propre serveur sans payer NjokaWork.",
  },
  {
    q: 'Mes données sont-elles en sécurité ?',
    a: 'Absolument. En étant Open Source, le code est audité par la communauté. Vous gardez le contrôle total.',
  },
])
</script>

<template>
  <div class="min-h-screen bg-white text-slate-900 selection:bg-rose-100 selection:text-rose-900">
    <header class="relative pt-20 pb-28 overflow-hidden">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none z-0">
        <div
          class="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-50 rounded-full blur-[120px] opacity-60"
        ></div>
      </div>

      <div class="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div class="animate-fade-in">
          <div
            class="inline-flex items-center gap-2 bg-rose-50 text-rose-700 px-4 py-1.5 rounded-full text-xs font-bold mb-8 border border-rose-100 shadow-sm"
          >
            <span class="w-2 h-2 bg-rose-600 rounded-full animate-pulse"></span>
            Version 1.0.0 disponible
          </div>
          <h1
            class="text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight"
          >
            Prenez le
            <span class="text-rose-600 relative"
              >pouvoir<span class="absolute bottom-2 left-0 w-full h-3 bg-rose-100 -z-10"></span
            ></span>
            sur votre gestion.
          </h1>
          <p class="text-xl text-slate-500 mb-10 leading-relaxed max-w-lg">
            NjokaWork est la plateforme open-source conçue pour propulser les PME vers l'excellence
            opérationnelle.
          </p>
          <div class="flex flex-wrap gap-4">
            <button
              class="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-rose-700 transition-all duration-300 shadow-xl shadow-slate-200 hover:shadow-rose-200 active:scale-95"
            >
              Essayer NjokaWork
            </button>
            <button
              class="bg-white border-2 border-slate-100 px-8 py-4 rounded-2xl font-bold text-lg hover:border-rose-200 transition-colors"
            >
              Documentation
            </button>
            <a
              href="https://github.com"
              class="flex items-center justify-center gap-2 border-2 border-slate-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all group"
            >
              <svg
                class="w-5 h-5 group-hover:text-rose-600"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                />
              </svg>
              GitHub
            </a>
          </div>
        </div>
        <div class="relative group">
          <div
            class="absolute -inset-4 bg-gradient-to-r from-rose-600 to-orange-400 rounded-[2.5rem] blur opacity-15 group-hover:opacity-30 transition duration-1000"
          ></div>
          <div class="relative bg-white p-2 rounded-[2.5rem] shadow-2xl border border-slate-100">
            <img
              src="https://placehold.co/800x600/f43f5e/ffffff?text=NjokaWork+Interface"
              class="rounded-[2rem] w-full"
              alt="App interface"
            />
          </div>
        </div>
      </div>
    </header>

    <section class="bg-slate-900 py-20 relative overflow-hidden">
      <div
        class="absolute top-0 right-0 w-1/2 h-full bg-rose-600/10 skew-x-12 translate-x-1/2"
      ></div>
      <div class="container mx-auto px-6 relative z-10">
        <div class="grid grid-cols-2 lg:grid-cols-3 gap-12 text-center">
          <div v-for="stat in stats" :key="stat.label" class="space-y-2">
            <div class="text-5xl font-black text-white tracking-tighter">{{ stat.value }}</div>
            <div class="text-rose-400 font-bold uppercase tracking-[0.2em] text-[10px]">
              {{ stat.label }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="py-32 bg-slate-50/50">
      <div class="container mx-auto px-6 text-center mb-20">
        <h2 class="text-4xl lg:text-5xl font-black mb-6">Une solution sans compromis</h2>
        <div class="w-16 h-1.5 bg-rose-600 mx-auto rounded-full shadow-sm shadow-rose-200"></div>
      </div>
      <div class="container mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="f in features"
          :key="f.title"
          class="group p-10 rounded-[2.5rem] bg-white border border-slate-100 hover:border-rose-100 hover:shadow-2xl hover:shadow-rose-500/5 transition-all duration-500"
        >
          <div
            class="w-16 h-16 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:bg-rose-600 group-hover:text-white transition-all duration-500 shadow-sm"
          >
            {{ f.icon }}
          </div>
          <h3 class="text-2xl font-bold mb-4 group-hover:text-rose-600 transition-colors">
            {{ f.title }}
          </h3>
          <p class="text-slate-500 leading-relaxed">{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <section id="pricing" class="py-32">
      <div class="container mx-auto px-6">
        <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div
            v-for="plan in pricing"
            :key="plan.name"
            :class="[
              plan.popular
                ? 'border-2 border-rose-600 shadow-2xl scale-105 z-10'
                : 'border border-slate-200 bg-white',
            ]"
            class="p-12 rounded-[3rem] relative transition-all duration-500"
          >
            <div
              v-if="plan.popular"
              class="absolute top-6 right-6 bg-rose-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest"
            >
              Recommandé
            </div>
            <h3 class="text-2xl font-bold mb-2">{{ plan.name }}</h3>
            <div class="text-4xl font-black mb-8 text-slate-900">
              {{ plan.price }} <span class="text-sm font-bold text-slate-400">FCFA/mois</span>
            </div>
            <ul class="space-y-5 mb-12">
              <li
                v-for="feat in plan.features"
                :key="feat"
                class="flex items-center gap-3 text-sm font-medium text-slate-600"
              >
                <span
                  class="w-5 h-5 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center text-[10px] font-black italic"
                  >✓</span
                >
                {{ feat }}
              </li>
            </ul>
            <button
              :class="[
                plan.popular
                  ? 'bg-rose-600 text-white hover:bg-rose-700 shadow-rose-200 shadow-xl'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200',
              ]"
              class="w-full py-5 rounded-2xl font-bold transition-all active:scale-95"
            >
              Choisir {{ plan.name }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section id="opensource" class="py-32 bg-slate-900 text-white overflow-hidden relative">
      <div
        class="container mx-auto px-6 flex flex-col md:flex-row items-center gap-20 relative z-10"
      >
        <div class="md:w-1/2">
          <h2 class="text-5xl font-black mb-10 leading-[1.1]">
            Pas de secrets, <br /><span class="text-rose-500">que des solutions.</span>
          </h2>
          <div class="space-y-8">
            <div
              v-for="(item, i) in [
                'Hébergez-le vous-même',
                'Audit de sécurité',
                'Contribution locale',
              ]"
              :key="i"
              class="flex gap-6 group"
            >
              <div
                class="bg-rose-600/20 text-rose-500 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 font-black border border-rose-600/30 group-hover:bg-rose-600 group-hover:text-white transition-all"
              >
                {{ i + 1 }}
              </div>
              <div>
                <h4 class="font-bold text-xl mb-1">{{ item }}</h4>
                <p class="text-slate-400">
                  NJokaWork garantit une transparence totale sur le traitement de vos données
                  critiques.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="md:w-1/2 grid grid-cols-2 gap-6">
          <div
            class="bg-white/5 backdrop-blur-sm p-10 rounded-[2.5rem] border border-white/10 text-center hover:bg-white/10 transition-colors"
          >
            <div class="text-4xl font-black mb-2 text-rose-500">MIT</div>
            <div class="text-slate-400 text-xs uppercase font-black tracking-widest">
              Licence Libre
            </div>
          </div>
          <div
            class="bg-rose-600 p-10 rounded-[2.5rem] text-center mt-12 shadow-2xl shadow-rose-600/20"
          >
            <div class="text-4xl font-black mb-2">∞</div>
            <div class="text-rose-100 text-xs uppercase font-black tracking-widest text-white/80">
              Évolutivité
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-32">
      <div class="container mx-auto px-6 max-w-3xl text-center">
        <h2 class="text-4xl font-black mb-16">Questions fréquentes</h2>
        <div class="space-y-6 text-left">
          <div
            v-for="faq in faqs"
            :key="faq.q"
            class="group bg-white p-8 rounded-3xl border border-slate-100 hover:border-rose-100 transition-all"
          >
            <h4
              class="font-bold text-xl mb-4 text-slate-900 group-hover:text-rose-600 transition-colors"
            >
              {{ faq.q }}
            </h4>
            <p class="text-slate-500 leading-relaxed">{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="pb-32">
      <div class="container mx-auto px-6">
        <div
          class="bg-slate-900 rounded-[4rem] p-16 md:p-24 relative overflow-hidden text-center border border-white/5"
        >
          <div
            class="absolute -top-24 -right-24 w-96 h-96 bg-rose-600/20 blur-[100px] rounded-full"
          ></div>
          <h2 class="text-5xl font-black text-white mb-8 relative z-10">Rejoignez le mouvement.</h2>
          <p class="text-slate-400 mb-12 text-xl max-w-xl mx-auto relative z-10 font-medium">
            Contribuez au futur de la gestion d'entreprise en Afrique.
          </p>
          <form
            class="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto relative z-10"
            @submit.prevent
          >
            <input
              type="email"
              placeholder="votre@email.com"
              class="flex-1 bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-rose-600 transition-all backdrop-blur-md"
            />
            <button
              class="bg-rose-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-rose-700 transition shadow-2xl shadow-rose-600/30 active:scale-95"
            >
              S'abonner
            </button>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.8s ease-out forwards;
}
</style>
