const QRCode = require('qrcode');
const { shell } = require('electron');
const remote = require('@electron/remote');
const fs = require('fs');

const generateBtn = document.getElementById('generateBtn');
const productNameInput = document.getElementById('productName');
const qrImage = document.getElementById('qrImage');
const productLink = document.getElementById('productLink');
const copyBtn = document.getElementById('copyBtn');
const exportBtn = document.getElementById('exportBtn');
const visitBtn = document.getElementById('visitBtn');

// Fonction toast maison
function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;

  // couleur selon le type
  if (type === 'success') toast.style.backgroundColor = "#4caf50";
  else if (type === 'error') toast.style.backgroundColor = "#e53935";
  else toast.style.backgroundColor = "#333";

  toast.className = "show";
  setTimeout(() => {
    toast.className = toast.className.replace("show", "");
  }, 3000);
}

generateBtn.addEventListener('click', async () => {
  const name = productNameInput.value.trim();
  if (!name) return showToast("Veuillez entrer un nom de produit.", "error");

  const url = `https://floor-and-design.fr/produit/${encodeURIComponent(name)}`;

  try {
    const dataUrl = await QRCode.toDataURL(url);
    qrImage.src = dataUrl;
    qrImage.style.display = 'block';
    productLink.textContent = url;
    productLink.href = url;
    document.getElementById('linkRow').style.display = 'flex';
    document.getElementById('actions').style.display = 'flex';
    showToast("QR Code généré !", "success");
  } catch (err) {
    console.error(err);
    showToast("Erreur lors de la génération du QR Code", "error");
  }
});

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(productLink.href)
    .then(() => showToast("Lien copié !", "success"))
    .catch(err => {
      console.error("Erreur copie:", err);
      showToast("Erreur lors de la copie du lien", "error");
    });
});

visitBtn.addEventListener('click', () => {
  shell.openExternal(productLink.href);
});

exportBtn.addEventListener('click', async () => {
  const dataUrl = qrImage.src;
  if (!dataUrl) return showToast("QR Code non généré.", "error");

  const buffer = Buffer.from(dataUrl.split(",")[1], "base64");

  try {
    const { filePath } = await remote.dialog.showSaveDialog({
      title: "Enregistrer le QR Code",
      defaultPath: `QR-Code-${productNameInput.value.trim()}.png`,
      filters: [{ name: "Images", extensions: ["png"] }]
    });

    if (filePath) {
      fs.writeFile(filePath, buffer, (err) => {
        if (err) {
          console.error("Erreur sauvegarde:", err);
          showToast("Erreur lors de la sauvegarde.", "error");
        } else {
          showToast("QR Code sauvegardé !", "success");
        }
      });
    } else {
      console.log("Sauvegarde annulée.");
    }
  } catch (err) {
    console.error("Erreur showSaveDialog:", err);
    showToast("Erreur lors de l'ouverture de la fenêtre de sauvegarde.", "error");
  }
});
