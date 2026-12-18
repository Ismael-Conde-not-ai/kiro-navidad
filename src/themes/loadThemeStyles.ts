// Loads every theme stylesheet in this folder, so adding a design only requires
// a registry entry and its `.css` file.
import.meta.glob('./*.css', { eager: true });
