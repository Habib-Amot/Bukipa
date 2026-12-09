import { formatSize } from "@/utils/formatter";
import { ALLOWED_FILE_EXT, USE_MOCK, PREVIEW_URL, MAX_FILE_SIZE } from "@/config/config";


function validateFile(file) {
  const name = file.name.toLowerCase();
  if (!ALLOWED_FILE_EXT.some((ext) => name.endsWith(ext))) {
    return "That file type isn't supported. Upload a CSV or Excel file.";
  }
  if (file.size > MAX_FILE_SIZE) {
    return `That file is ${formatSize(file.size)}. The limit is 5 MB.`;
  }
  if (file.size === 0) {
    return "That file is empty.";
  }
  return null;
}


// Upload with progress (fetch can't report upload progress, XHR can)
function uploadForPreview(file, onProgress) {
  if (USE_MOCK) {
    return new Promise((resolve) => {
      let upload_progress = 0;
      const timer = setInterval(() => {
        upload_progress += 20;
        onProgress(Math.min(upload_progress, 100));
        if (upload_progress >= 100) {
          clearInterval(timer);
          resolve({
            rows: [
              { date: "2026-11-01", description: "Salary payment", amount: 3200, type: "credit", category: "Salary", duplicate: false, issues: [] },
              { date: "2026-11-03", description: "Grocery shopping at Fresh Mart", amount: 84.35, type: "debit", category: "Food", duplicate: false, issues: [] },
              { date: "2026-11-05", description: "Electricity bill", amount: 120.5, type: "debit", category: "Bills", duplicate: true, issues: [] },
              { date: "2026-11-07", description: "Netflix subscription", amount: 15.99, type: "debit", category: "Entertainment", duplicate: false, issues: [] },
              { date: "", description: "Transfer from friend", amount: 75, type: "credit", category: null, duplicate: false, issues: ["Missing date"] },
              { date: "2026-11-12", description: "Fuel purchase", amount: NaN, type: "debit", category: "Transport", duplicate: false, issues: ["Invalid amount"] },
              { date: "2026-11-14", description: "Online course", amount: 199, type: "debit", category: "Education", duplicate: false, issues: [] },
            ],
          });
        }
      }, 250);
    });
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", PREVIEW_URL);
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          reject(new Error("The server sent a response we couldn't read."));
        }
      } else {
        let detail = `The server responded with ${xhr.status}.`;
        try {
          detail = JSON.parse(xhr.responseText).detail || detail;
        } catch {
          /* keep default message */
        }
        reject(new Error(detail));
      }
    };
    xhr.onerror = () => reject(new Error("Network error. Check your connection."));
    const body = new FormData();
    body.append("file", file);
    xhr.send(body);
  });
}

export { validateFile, uploadForPreview }
