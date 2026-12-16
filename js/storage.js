const STORAGE_KEY = "ryan_todo_list_v1";

/**
 * Mengambil daftar task dari localStorage.
 * @returns {Array<Object>}
 */
export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Gagal memuat data dari localStorage:", error);
    return [];
  }
}

/**
 * Menyimpan daftar task ke localStorage.
 * @param {Array<Object>} tasks
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Gagal menyimpan data ke localStorage:", error);
  }
}