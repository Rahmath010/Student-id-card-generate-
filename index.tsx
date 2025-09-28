// All application logic is now in plain JavaScript.
// FIX: Declare global variables for external libraries to prevent "Cannot find name" errors.
declare var QRCode: any;
declare var html2canvas: any;

document.addEventListener('DOMContentLoaded', () => {
  // --- STATE MANAGEMENT ---
  const state = {
    universityName: 'Metropolis University',
    universityLogo: null,
    profilePicture: null,
    studentName: 'Alex Doe',
    studentId: 'MU20241024',
    dateOfBirth: '2002-08-15',
    issueDate: new Date().toISOString().split('T')[0],
    fatherName: 'John Doe',
    address: '123 University Ave, Metropolis, 10101',
    qrCodeUrl: 'https://google.com',
    qrCodeLogo: null,
    uploadedQrCode: null,
    showQrCode: true,
    generatedQrCodeUrl: 'https://google.com',
    orientation: 'vertical',
    cardStyle: 'modern',
    qrCodeMode: 'generate',
  };

  // --- DOM ELEMENT REFERENCES ---
  // FIX: Cast elements to their specific types to avoid property access errors.
  const form = {
    universityName: document.getElementById('universityName') as HTMLInputElement,
    studentName: document.getElementById('studentName') as HTMLInputElement,
    fatherName: document.getElementById('fatherName') as HTMLInputElement,
    studentId: document.getElementById('studentId') as HTMLInputElement,
    dateOfBirth: document.getElementById('dateOfBirth') as HTMLInputElement,
    issueDate: document.getElementById('issueDate') as HTMLInputElement,
    address: document.getElementById('address') as HTMLInputElement,
    qrCodeUrl: document.getElementById('qrCodeUrl') as HTMLInputElement,
    // Buttons
    orientationVerticalBtn: document.getElementById('orientation-vertical-btn') as HTMLButtonElement,
    orientationHorizontalBtn: document.getElementById('orientation-horizontal-btn') as HTMLButtonElement,
    styleModernBtn: document.getElementById('style-modern-btn') as HTMLButtonElement,
    styleClassicBtn: document.getElementById('style-classic-btn') as HTMLButtonElement,
    styleMinimalistBtn: document.getElementById('style-minimalist-btn') as HTMLButtonElement,
    toggleQrCode: document.getElementById('toggle-qrcode') as HTMLInputElement,
    toggleQrCodeLabel: document.getElementById('toggle-qrcode-label') as HTMLElement,
    qrCodeModeGenerateBtn: document.getElementById('qrcode-mode-generate-btn') as HTMLButtonElement,
    qrCodeModeUploadBtn: document.getElementById('qrcode-mode-upload-btn') as HTMLButtonElement,
    generateQrCodeBtn: document.getElementById('generate-qrcode-btn') as HTMLButtonElement,
    downloadBtn: document.getElementById('download-btn') as HTMLButtonElement,
    // Containers
    qrCodeControlsContainer: document.getElementById('qrcode-controls-container') as HTMLElement,
    qrCodeGenerateControls: document.getElementById('qrcode-generate-controls') as HTMLElement,
    qrCodeUploadControls: document.getElementById('qrcode-upload-controls') as HTMLElement,
  };

  const idCard = {
    ref: document.getElementById('id-card-ref'),
    preview: document.getElementById('id-card-preview'),
    headerBar: document.getElementById('id-card-header-bar'),
    bgElements: document.getElementById('id-card-bg-elements'),
    content: document.getElementById('id-card-content'),
  };

  // --- STYLES CONFIG ---
  const stylesConfig = {
    modern: {
      container: "bg-gray-50 text-gray-900 rounded-2xl shadow-2xl",
      headerBar: "bg-gradient-to-r from-sky-500 to-indigo-600",
      profileRing: "bg-gradient-to-tr from-sky-400 to-indigo-500",
      qrCodeRing: "bg-gradient-to-br from-blue-400 to-orange-500",
      idText: "text-indigo-600",
      sectionBorder: "border-dashed border-gray-300",
      font: "font-sans",
      label: "text-gray-500 tracking-wider",
      value: "text-gray-800",
      universityName: "text-gray-800",
    },
    classic: {
      container: "bg-[#FDFBF5] text-[#3A3A3A] rounded-lg shadow-lg border-2 border-[#B8860B]",
      headerBar: "bg-[#000080]",
      profileRing: "border-4 border-[#B8860B]",
      qrCodeRing: "border-2 border-[#B8860B]",
      idText: "text-[#000080]",
      sectionBorder: "border-solid border-[#B8860B]",
      font: "font-serif",
      label: "text-[#6B4F4F] tracking-normal",
      value: "text-[#3A3A3A]",
      universityName: "text-[#000080]",
    },
    minimalist: {
      container: "bg-white text-gray-800 rounded-lg shadow-md border border-gray-200",
      headerBar: "bg-gray-800",
      profileRing: "border-2 border-gray-300",
      qrCodeRing: "border border-gray-300",
      idText: "text-gray-600",
      sectionBorder: "border-dashed border-gray-200",
      font: "font-sans",
      label: "text-gray-500 tracking-wider",
      value: "text-gray-800",
      universityName: "text-gray-800",
    }
  };

  // --- IMAGE UPLOADER ---
  const createImageUploader = (containerId, label, shape = 'square', onUpload) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const uploaderId = `${containerId}-input`;
    const html = `
      <div>
        <label class="block text-sm font-medium text-gray-300 mb-1">${label}</label>
        <div class="flex items-center space-x-4">
          <div id="${containerId}-preview" class="w-16 h-16 bg-gray-700 border-2 border-dashed border-gray-500 flex items-center justify-center text-gray-400 cursor-pointer hover:bg-gray-600 hover:border-orange-500 transition ${shape === 'circle' ? 'rounded-full' : 'rounded-md'}">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          </div>
          <button type="button" class="upload-btn bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition">Upload</button>
          <input type="file" id="${uploaderId}" class="hidden" accept="image/png, image/jpeg, image/gif, image/svg+xml">
        </div>
      </div>
    `;
    container.innerHTML = html;

    const fileInput = document.getElementById(uploaderId);
    const preview = document.getElementById(`${containerId}-preview`);

    container.querySelector('.upload-btn').addEventListener('click', () => fileInput.click());
    preview.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', (event) => {
      // FIX: Cast event.target to HTMLInputElement to access the 'files' property.
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result;
          preview.innerHTML = `<img src="${result}" alt="Preview" class="w-full h-full object-cover ${shape === 'circle' ? 'rounded-full' : 'rounded-md'}" />`;
          onUpload(result);
        };
        reader.readAsDataURL(file);
      }
    });
  };

  // --- QR CODE GENERATOR ---
  const generateQrCode = (canvas, url, logo) => {
    if (typeof QRCode === 'undefined' || !canvas) {
      setTimeout(() => generateQrCode(canvas, url, logo), 100);
      return;
    }
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const size = 256;
    canvas.width = size;
    canvas.height = size;
    ctx.clearRect(0, 0, size, size);

    if (!url) {
      ctx.font = "bold 20px sans-serif";
      ctx.fillStyle = "#9CA3AF";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Enter a URL", size / 2, size / 2 - 12);
      ctx.fillText("& click Generate", size / 2, size / 2 + 12);
      return;
    }
    
    QRCode.toCanvas(canvas, url, { width: size, margin: 2, color: { dark: '#000000', light: '#FFFFFF' }, errorCorrectionLevel: logo ? 'H' : 'M' }, (error) => {
      if (error) {
        ctx.clearRect(0, 0, size, size);
        ctx.font = "bold 20px sans-serif";
        ctx.fillStyle = "#EF4444";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("Invalid URL", size / 2, size / 2);
        return;
      }
      if (logo && ctx) {
        const logoImg = new Image();
        logoImg.crossOrigin = "Anonymous";
        logoImg.src = logo;
        logoImg.onload = () => {
          const logoSize = size * 0.3;
          const logoX = (size - logoSize) / 2;
          const logoY = (size - logoSize) / 2;
          const padding = 5;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(logoX - padding, logoY - padding, logoSize + padding * 2, logoSize + padding * 2);
          ctx.drawImage(logoImg, logoX, logoY, logoSize, logoSize);
        };
      }
    });
  };

  // --- RENDER FUNCTION ---
  const renderIdCard = () => {
    // 1. Apply Style & Orientation classes
    const currentStyle = stylesConfig[state.cardStyle];
    const orientationClasses = state.orientation === 'vertical' ? "w-80 h-[500px] flex-col" : "w-[520px] h-80";
    idCard.preview.className = `relative p-6 flex overflow-hidden transform transition-all duration-300 hover:scale-105 ${currentStyle.container} ${currentStyle.font} ${orientationClasses}`;
    idCard.headerBar.className = `absolute top-0 left-0 w-full h-2 ${currentStyle.headerBar}`;
    
    // 2. Render background elements for style
    if (state.cardStyle === 'modern') {
      idCard.bgElements.innerHTML = `
        <div class="absolute -top-20 -left-20 w-56 h-56 bg-sky-100 rounded-full opacity-50 blur-xl"></div>
        <div class="absolute -bottom-20 -right-10 w-56 h-56 bg-indigo-100 rounded-full opacity-50 blur-xl"></div>
        <div class="absolute inset-0 opacity-30" style="background-image: radial-gradient(circle, rgba(0,0,0,0.04) 1px, transparent 1px); background-size: 1.25rem 1.25rem; mix-blend-mode: multiply;"></div>
      `;
    } else if (state.cardStyle === 'classic') {
       idCard.bgElements.innerHTML = `<div class="absolute inset-0 opacity-5" style="background-image: url(&quot;data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000080' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E&quot;); mix-blend-mode: multiply;"></div>`;
    } else {
      idCard.bgElements.innerHTML = '';
    }

    // 3. QR Code Content
    const qrCodeHtml = `
      <div class="w-full h-full bg-white rounded-lg p-1.5 flex items-center justify-center shadow-inner">
        ${state.qrCodeMode === 'generate' ? 
          `<canvas id="qrcode-canvas" class="w-full h-full"></canvas>` :
          (state.uploadedQrCode ? 
            `<img src="${state.uploadedQrCode}" alt="Uploaded QR Code" class="w-full h-full object-contain" />` :
            `<div class="text-center text-xs text-gray-400 font-semibold p-2">Upload a QR Code image</div>`
          )
        }
      </div>
    `;

    // 4. Render Layouts
    const logoPlaceholder = `<svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v11.494m-5.22-5.22h10.44M18 10.042A8.001 8.001 0 006 10.042m12 0a8.001 8.001 0 01-12 0" /></svg>`;
    const profilePlaceholder = `<svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>`;

    if (state.orientation === 'vertical') {
      idCard.content.innerHTML = `
        <div class="relative z-10 flex-grow flex flex-col h-full">
          <header class="flex items-center justify-start gap-3 mb-4">
            <div class="w-16 h-16 bg-white/60 backdrop-blur-sm rounded-lg flex items-center justify-center border border-gray-200 shadow-sm flex-shrink-0">
              ${state.universityLogo ? `<img src="${state.universityLogo}" alt="Logo" class="max-w-full max-h-full object-contain p-1" />` : logoPlaceholder}
            </div>
            <h1 class="text-left text-lg font-extrabold flex-1 leading-tight ${currentStyle.universityName}">${state.universityName}</h1>
          </header>
          <section class="flex flex-col items-center text-center">
            <div class="w-32 h-32 rounded-full p-1.5 shadow-lg ${currentStyle.profileRing}">
              <div class="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                ${state.profilePicture ? `<img src="${state.profilePicture}" alt="Student" class="w-full h-full object-cover" />` : profilePlaceholder}
              </div>
            </div>
            <h2 class="mt-3 text-2xl font-bold tracking-wide">${state.studentName}</h2>
            <p class="mt-1 font-medium tracking-wider ${currentStyle.idText}">ID: ${state.studentId}</p>
            <div class="mt-4 text-xs text-left w-full grid ${state.showQrCode ? 'grid-cols-2' : 'grid-cols-1'} gap-4 items-start">
              <div class="space-y-2">
                <div><p class="font-bold ${currentStyle.label}">FATHER'S NAME</p><p class="font-medium ${currentStyle.value}">${state.fatherName}</p></div>
                <div><p class="font-bold ${currentStyle.label}">DATE OF BIRTH</p><p class="font-medium ${currentStyle.value}">${state.dateOfBirth}</p></div>
                <div><p class="font-bold ${currentStyle.label}">ISSUE DATE</p><p class="font-medium ${currentStyle.value}">${state.issueDate}</p></div>
              </div>
              ${state.showQrCode ? `<div class="flex items-center justify-center"><div class="w-32 h-32 rounded-xl p-1 shadow-xl ${currentStyle.qrCodeRing}">${qrCodeHtml}</div></div>` : ''}
            </div>
          </section>
          <footer class="mt-auto pt-4 border-t-2 ${currentStyle.sectionBorder}">
            <div class="w-full text-center text-xs">
              <div><p class="font-bold ${currentStyle.label}">ADDRESS</p><p class="font-medium break-words ${currentStyle.value}">${state.address}</p></div>
            </div>
          </footer>
        </div>
      `;
    } else { // Horizontal
      idCard.content.innerHTML = `
        <div class="relative z-10 flex-grow grid grid-cols-5 gap-4 h-full">
          <div class="col-span-2 flex flex-col items-center justify-center text-center border-r-2 pr-4 ${currentStyle.sectionBorder}">
            <div class="w-28 h-28 rounded-full p-1.5 shadow-lg ${currentStyle.profileRing}">
              <div class="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                 ${state.profilePicture ? `<img src="${state.profilePicture}" alt="Student" class="w-full h-full object-cover" />` : profilePlaceholder}
              </div>
            </div>
            <h2 class="mt-3 text-2xl font-bold tracking-wide leading-tight">${state.studentName}</h2>
            <p class="mt-1 font-medium tracking-wider ${currentStyle.idText}">ID: ${state.studentId}</p>
          </div>
          <div class="col-span-3 flex flex-col">
            <header class="flex items-center justify-start gap-3 mb-3">
              <div class="w-12 h-12 bg-white/60 backdrop-blur-sm rounded-lg flex items-center justify-center border border-gray-200 shadow-sm flex-shrink-0">
                ${state.universityLogo ? `<img src="${state.universityLogo}" alt="Logo" class="max-w-full max-h-full object-contain p-1" />` : logoPlaceholder.replace('h-8 w-8', 'h-6 w-6')}
              </div>
              <h1 class="text-left text-lg font-extrabold flex-1 leading-tight ${currentStyle.universityName}">${state.universityName}</h1>
            </header>
            <section class="flex-grow text-xs text-left w-full grid ${state.showQrCode ? 'grid-cols-2' : 'grid-cols-1'} gap-x-4">
              <div class="space-y-1.5">
                <div><p class="font-bold ${currentStyle.label}">FATHER'S NAME</p><p class="font-medium ${currentStyle.value}">${state.fatherName}</p></div>
                <div><p class="font-bold ${currentStyle.label}">DATE OF BIRTH</p><p class="font-medium ${currentStyle.value}">${state.dateOfBirth}</p></div>
                <div><p class="font-bold ${currentStyle.label}">ISSUE DATE</p><p class="font-medium ${currentStyle.value}">${state.issueDate}</p></div>
                <div class="pt-1"><p class="font-bold ${currentStyle.label}">ADDRESS</p><p class="font-medium break-words ${currentStyle.value}">${state.address}</p></div>
              </div>
              ${state.showQrCode ? `<div class="flex items-center justify-center"><div class="w-32 h-32 rounded-xl p-1 shadow-xl ${currentStyle.qrCodeRing}">${qrCodeHtml}</div></div>` : ''}
            </section>
          </div>
        </div>
      `;
    }

    // 5. Generate QR code if needed
    if (state.showQrCode && state.qrCodeMode === 'generate') {
      const canvas = document.getElementById('qrcode-canvas');
      if (canvas) {
        generateQrCode(canvas, state.generatedQrCodeUrl, state.qrCodeLogo);
      }
    }
  };

  // --- EVENT LISTENERS ---
  const setupEventListeners = () => {
    // Text inputs
    ['universityName', 'studentName', 'fatherName', 'studentId', 'dateOfBirth', 'issueDate', 'address', 'qrCodeUrl'].forEach(key => {
      form[key].addEventListener('input', (e) => {
        state[key] = (e.target as HTMLInputElement).value;
        if (key !== 'qrCodeUrl') renderIdCard(); // Don't re-render for QR URL input
      });
    });

    // Layout buttons
    form.orientationVerticalBtn.addEventListener('click', () => {
      state.orientation = 'vertical';
      form.orientationVerticalBtn.classList.add('bg-orange-600', 'text-white');
      form.orientationHorizontalBtn.classList.remove('bg-orange-600', 'text-white');
      renderIdCard();
    });
    form.orientationHorizontalBtn.addEventListener('click', () => {
      state.orientation = 'horizontal';
      form.orientationHorizontalBtn.classList.add('bg-orange-600', 'text-white');
      form.orientationVerticalBtn.classList.remove('bg-orange-600', 'text-white');
      renderIdCard();
    });

    // Style buttons
    const styleButtons = { modern: form.styleModernBtn, classic: form.styleClassicBtn, minimalist: form.styleMinimalistBtn };
    Object.entries(styleButtons).forEach(([style, btn]) => {
      btn.addEventListener('click', () => {
        state.cardStyle = style;
        Object.values(styleButtons).forEach(b => b.classList.remove('bg-orange-600', 'text-white'));
        btn.classList.add('bg-orange-600', 'text-white');
        renderIdCard();
      });
    });
    
    // QR Code Toggle
    form.toggleQrCode.addEventListener('change', (e) => {
      // FIX: Cast event.target to HTMLInputElement to access the 'checked' property.
      state.showQrCode = (e.target as HTMLInputElement).checked;
      form.toggleQrCodeLabel.textContent = state.showQrCode ? 'On' : 'Off';
      form.qrCodeControlsContainer.style.display = state.showQrCode ? 'block' : 'none';
      renderIdCard();
    });

    // QR Code Mode
    form.qrCodeModeGenerateBtn.addEventListener('click', () => {
      state.qrCodeMode = 'generate';
      form.qrCodeModeGenerateBtn.classList.add('bg-orange-600', 'text-white');
      form.qrCodeModeUploadBtn.classList.remove('bg-orange-600', 'text-white');
      form.qrCodeGenerateControls.style.display = 'block';
      form.qrCodeUploadControls.style.display = 'none';
      renderIdCard();
    });
    form.qrCodeModeUploadBtn.addEventListener('click', () => {
      state.qrCodeMode = 'upload';
      form.qrCodeModeUploadBtn.classList.add('bg-orange-600', 'text-white');
      form.qrCodeModeGenerateBtn.classList.remove('bg-orange-600', 'text-white');
      form.qrCodeGenerateControls.style.display = 'none';
      form.qrCodeUploadControls.style.display = 'block';
      renderIdCard();
    });
    
    // Generate QR Button
    form.generateQrCodeBtn.addEventListener('click', () => {
      state.generatedQrCodeUrl = state.qrCodeUrl;
      renderIdCard();
    });
    
    // Download Button
    form.downloadBtn.addEventListener('click', () => {
      if (idCard.ref) {
        form.downloadBtn.disabled = true;
        form.downloadBtn.innerHTML = `
          <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
          <span>Downloading...</span>`;
        
        html2canvas(idCard.ref, { backgroundColor: null, useCORS: true, scale: 3 }).then((canvas) => {
          const link = document.createElement('a');
          link.download = 'student-id-card.png';
          link.href = canvas.toDataURL('image/png');
          link.click();
        }).finally(() => {
          form.downloadBtn.disabled = false;
          form.downloadBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
            <span>Download ID Card</span>`;
        });
      }
    });
  };
  
  // --- INITIALIZATION ---
  const initialize = () => {
    // Set initial form values from state
    Object.keys(form).forEach(key => {
      if (form[key] && form[key].nodeName === 'INPUT') {
        (form[key] as HTMLInputElement).value = state[key];
      }
    });
    form.toggleQrCode.checked = state.showQrCode;

    // Create image uploaders
    createImageUploader('university-logo-uploader', 'University Logo', 'square', (dataUrl) => {
      state.universityLogo = dataUrl;
      renderIdCard();
    });
    createImageUploader('profile-picture-uploader', 'Profile Picture', 'circle', (dataUrl) => {
      state.profilePicture = dataUrl;
      renderIdCard();
    });
    createImageUploader('qrcode-logo-uploader', 'QR Code Center Logo (Optional)', 'square', (dataUrl) => {
      state.qrCodeLogo = dataUrl;
      renderIdCard();
    });
    createImageUploader('uploaded-qrcode-uploader', 'Upload Your QR Code Image', 'square', (dataUrl) => {
      state.uploadedQrCode = dataUrl;
      renderIdCard();
    });

    setupEventListeners();
    renderIdCard();
  };

  initialize();
});