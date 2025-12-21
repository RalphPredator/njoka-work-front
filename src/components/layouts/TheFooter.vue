<template>
  <footer class="bg-white border-t border-slate-100 pt-24 pb-12">
    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
        <div class="col-span-2">
          <div class="text-2xl font-black mb-6">NjokaWork</div>
          <p class="text-slate-500 max-w-sm mb-6">
            La première solution de gestion d'entreprise africaine construite en Open Source.
            Transparente, rapide et gratuite.
          </p>
          <div class="flex gap-4">
            <span class="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full"
              >Serveur : Bafoussam, CMR</span
            >
            <span class="px-3 py-1 bg-slate-100 text-slate-700 text-xs font-bold rounded-full"
              >Version 1.0.0-beta</span
            >
          </div>
        </div>

        <div v-for="(col, title) in footerLinks" :key="title">
          <h4 class="font-bold text-slate-900 mb-6">{{ title }}</h4>
          <ul class="space-y-4">
            <li v-for="link in col" :key="link">
              <a
                href="#"
                class="text-sm text-slate-500 hover:text-rose-600 transition-colors font-medium"
                >{{ link }}</a
              >
            </li>
          </ul>
        </div>
      </div>

      <div
        class="pt-12 border-t border-slate-50 flex flex-col md:row items-center justify-between gap-6"
      >
        <div class="text-slate-400 text-xs font-medium">
          © 2025 NjokaWork. Fièrement développé sous licence MIT.
        </div>
        <div class="flex gap-8 text-xs font-bold text-slate-400">
          <a href="#" class="hover:text-slate-900">Confidentialité</a>
          <a href="#" class="hover:text-slate-900">Conditions d'utilisation</a>
          <a href="#" class="hover:text-slate-900">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
</template>
<script setup>
const footerLinks = {
  Produit: ['Fonctionnalités', 'Sécurité', 'Feuille de route', 'Changements'],
  Ressources: ['Documentation', 'API', 'Guides', 'Blog'],
  Société: ['À propos', 'Contact', 'Contributeurs', 'Soutien'],
}
</script>
