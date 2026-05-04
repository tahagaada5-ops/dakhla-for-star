import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        stay: resolve(__dirname, 'stay.html'),
        activities: resolve(__dirname, 'activities.html'),
        experience: resolve(__dirname, 'experience.html'),
        gallery: resolve(__dirname, 'gallery.html'),
        booking: resolve(__dirname, 'booking.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
});
