import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [],
  }),

  actions: {
    // type: 'success', 'error', 'info', 'warning'
    add(message, type = 'success', duration = 4000) {
      const id = Date.now()
      this.notifications.push({ id, message, type })

      // Auto-suppression
      setTimeout(() => {
        this.remove(id)
      }, duration)
    },

    remove(id) {
      this.notifications = this.notifications.filter((n) => n.id !== id)
    },
  },
})
