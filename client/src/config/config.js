const USE_MOCK = true;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_FILE_EXT = [".csv", ".xlsx", ".xls"];
const PREVIEW_URL = "http://localhost:8000/statements/preview"; // returns { rows: [...] }
const IMPORT_URL = "http://localhost:8000/statements/import"; // receives { rows: [...] }


export { ALLOWED_FILE_EXT, PREVIEW_URL, IMPORT_URL, USE_MOCK, MAX_FILE_SIZE }