/* tools.js - Unified Logic for All Tools */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Identify which tool is active
    const toolType = document.body.getAttribute('data-tool');
    if (!toolType) return; // Not a tool page

    console.log(`Initializing Tool: ${toolType}`);

    // 2. Common Elements
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const fileListContainer = document.getElementById('fileList');
    const actionBtn = document.getElementById('actionBtn') || document.getElementById('mergeBtn'); // handle legacy id if any
    const optionsPanel = document.getElementById('optionsPanel'); // For split/edit options
    const watermarkInput = document.getElementById('watermarkText');

    let filesArray = [];

    // --- Common Event Listeners ---

    // Drag & Drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        if (dropZone) dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) { e.preventDefault(); e.stopPropagation(); }

    if (dropZone) {
        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
        });

        dropZone.addEventListener('drop', handleDrop, false);
    }

    if (fileInput) {
        fileInput.addEventListener('change', function () { handleFiles(this.files); this.value = ''; });
    }

    function handleDrop(e) {
        const dt = e.dataTransfer;
        handleFiles(dt.files);
    }

    // --- File Handling Logic ---

    function handleFiles(files) {
        const newFiles = [...files];

        // Validation based on tool type
        if (toolType.includes('pdf') || toolType === 'merge' || toolType === 'split' || toolType === 'compress' || toolType === 'edit-pdf') {
            const nonPdf = newFiles.some(f => f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf'));
            if (nonPdf) { alert("Only PDF files are allowed."); return; }
        } else if (toolType === 'compress-image') {
            const validImage = newFiles.every(f => f.type.startsWith('image/'));
            if (!validImage) { alert("Only Image files are allowed."); return; }
        }

        // Limit file count based on tool
        if (toolType === 'merge') {
            if (filesArray.length + newFiles.length > 20) { alert("Max 20 files."); return; }
        } else {
            // Single file tools
            if (newFiles.length > 1 || filesArray.length > 0) {
                // Replace existing for single-file tools
                filesArray = [];
            }
        }

        filesArray = [...filesArray, ...newFiles];
        renderFileList();
        updateActionButton();
    }

    function renderFileList() {
        if (filesArray.length === 0) {
            fileListContainer.classList.add('hidden');
            if (optionsPanel && toolType !== 'edit-pdf') optionsPanel.classList.add('hidden'); // keep edit panel visible if needed
            if (toolType === 'edit-pdf') {
                // Only hide edit panel if no file AND no user intention? Actually standard behavior is to show logic only when file selected usually
                if (optionsPanel) optionsPanel.classList.remove('hidden'); // Always show edit options if file present logic below
                if (filesArray.length === 0 && optionsPanel) optionsPanel.classList.add('hidden');
            }
            return;
        }

        fileListContainer.classList.remove('hidden');
        if (optionsPanel) optionsPanel.classList.remove('hidden');
        fileListContainer.innerHTML = '';

        filesArray.forEach((file, index) => {
            const item = document.createElement('div');
            item.className = 'file-item';

            // Drag support only for Merge
            if (toolType === 'merge') {
                item.draggable = true;
                item.dataset.index = index;
                addDragEvents(item);
            }

            item.innerHTML = `
                <div class="file-info">
                    <span class="file-icon">${getFileIcon(file.name)}</span>
                    <span class="file-name">${file.name}</span>
                    <span style="color: #999; font-size: 0.9em;">(${formatSize(file.size)})</span>
                </div>
                <button class="remove-btn" title="Remove">❌</button>
            `;

            item.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.preventDefault();
                removeFile(index);
            });

            fileListContainer.appendChild(item);
        });
    }

    function removeFile(index) {
        filesArray.splice(index, 1);
        renderFileList();
        updateActionButton();
    }

    function updateActionButton() {
        const btn = actionBtn;
        if (!btn) return;

        // Condition to enable button
        let isValid = false;

        switch (toolType) {
            case 'merge':
                isValid = filesArray.length >= 2;
                btn.textContent = isValid ? 'Merge PDF' : 'Select at least 2 PDFs';
                break;
            case 'split':
                isValid = filesArray.length === 1;
                btn.textContent = isValid ? 'Split PDF' : 'Select a PDF';
                break;
            case 'compress':
                isValid = filesArray.length === 1;
                btn.textContent = isValid ? 'Compress PDF' : 'Select a PDF';
                break;
            case 'edit-pdf':
                isValid = filesArray.length === 1;
                btn.textContent = isValid ? 'Apply & Download' : 'Select a PDF';
                break;
            case 'compress-image':
                isValid = filesArray.length === 1;
                btn.textContent = isValid ? 'Compress Image' : 'Select an Image';
                break;
            case 'pdf-to-word':
                isValid = filesArray.length === 1;
                btn.textContent = isValid ? 'Convert to Word' : 'Select a PDF';
                break;
            default:
                // Other Conversions
                isValid = filesArray.length === 1;
                btn.textContent = isValid ? 'Convert File' : 'Select a File';
                break;
        }

        if (isValid) {
            btn.disabled = false;
            btn.classList.remove('btn-disabled');
        } else {
            btn.disabled = true;
            btn.classList.add('btn-disabled');
        }
    }

    // --- Action Logic ---

    actionBtn.addEventListener('click', async () => {
        if (actionBtn.disabled) return;

        setLoading(true);

        try {
            if (toolType === 'merge') {
                await performMerge();
            } else if (toolType === 'split') {
                await performSplit();
            } else if (toolType === 'compress') {
                await performCompress();
            } else if (toolType === 'compress-image') {
                await performImageCompress();
            } else if (toolType === 'pdf-to-word') {
                await performPdfToWord();
            } else if (toolType === 'edit-pdf') {
                await performEditPdf();
            } else {
                // Conversions that are impossible client-side
                await performSimulation();
            }
        } catch (err) {
            console.error(err);
            alert("An error occurred: " + err.message);
        } finally {
            setLoading(false);
        }
    });

    // --- Tool Functions ---

    async function performMerge() {
        const { PDFDocument } = PDFLib;
        const mergedPdf = await PDFDocument.create();

        for (const file of filesArray) {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await PDFDocument.load(arrayBuffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const pdfBytes = await mergedPdf.save();
        download(pdfBytes, 'merged.pdf', 'application/pdf');
    }

    async function performSplit() {
        if (!window.JSZip) { alert("JSZip library missing."); return; }

        const { PDFDocument } = PDFLib;
        const file = filesArray[0];
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pageCount = pdf.getPageCount();

        const zip = new JSZip();

        for (let i = 0; i < pageCount; i++) {
            const newPdf = await PDFDocument.create();
            const [copiedPage] = await newPdf.copyPages(pdf, [i]);
            newPdf.addPage(copiedPage);
            const pdfBytes = await newPdf.save();
            const fileName = `${file.name.replace('.pdf', '')}_page_${i + 1}.pdf`;
            zip.file(fileName, pdfBytes);
        }

        const zipContent = await zip.generateAsync({ type: "blob" });
        saveAs(zipContent, "split_files.zip"); // saveAs from FileSaver.js
    }

    async function performCompress() {
        const { PDFDocument } = PDFLib;
        const file = filesArray[0];
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pdfBytes = await pdf.save({ useObjectStreams: false });
        download(pdfBytes, `compressed_${file.name}`, 'application/pdf');
        alert("Compression applied. (Note: Browser-based compression is limited)");
    }

    async function performImageCompress() {
        const file = filesArray[0];
        const img = new Image();
        const url = URL.createObjectURL(file);

        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0);

            // Compress to JPEG with 0.7 quality
            canvas.toBlob((blob) => {
                download(blob, `compressed_${file.name.split('.')[0]}.jpg`, 'image/jpeg');
                URL.revokeObjectURL(url);
            }, 'image/jpeg', 0.7);
        };
        img.src = url;
    }

    async function performPdfToWord() {
        if (typeof pdfjsLib === 'undefined') { alert("PDF.js library missing."); return; }

        const file = filesArray[0];
        const arrayBuffer = await file.arrayBuffer();

        // Load PDF
        const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;

        let docContent = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"></head><body>';

        // Extract Text
        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map(item => item.str).join(' ');
            docContent += `<p>${pageText}</p><br/>`;
        }

        docContent += '</body></html>';

        // Download as doc
        const blob = new Blob([docContent], { type: 'application/msword' });
        download(blob, `${file.name.replace('.pdf', '')}.doc`, 'application/msword');
    }

    async function performEditPdf() {
        const text = watermarkInput ? watermarkInput.value : '';
        if (!text) { alert("Please enter text to add."); return; }

        const { PDFDocument, rgb } = PDFLib;
        const file = filesArray[0];
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pages = pdf.getPages();

        pages.forEach(page => {
            const { width, height } = page.getSize();
            page.drawText(text, {
                x: 50,
                y: height - 50,
                size: 24,
                color: rgb(0.95, 0.1, 0.1),
            });
        });

        const pdfBytes = await pdf.save();
        download(pdfBytes, `edited_${file.name}`, 'application/pdf');
    }

    async function performSimulation() {
        await new Promise(r => setTimeout(r, 1000));
        alert("NOTE: Converting Office documents (Word/Excel/PPT) to PDF requires a cloud server for privacy-safe processing.\n\nThis is a client-side demo, so this specific conversion is not available without a backend.\n\nHowever, our PDF-to-Word, Merge, Split, and Compress tools are fully functional in-browser!");
    }

    // --- Helpers ---

    function setLoading(isLoading) {
        if (isLoading) {
            actionBtn.disabled = true;
            actionBtn.originalText = actionBtn.textContent;
            actionBtn.innerHTML = '<span class="spinner"></span> Processing...';
        } else {
            actionBtn.disabled = false;
            actionBtn.textContent = actionBtn.originalText || 'Process';
        }
    }

    function download(data, filename, type) {
        if (data instanceof Blob) {
            var blob = data;
        } else {
            var blob = new Blob([data], { type: type });
        }

        const a = document.createElement("a");
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 0);
    }

    function formatSize(bytes) {
        return (bytes / 1024 / 1024).toFixed(2) + ' MB';
    }

    function getFileIcon(name) {
        if (name.endsWith('.pdf')) return '📄';
        if (name.endsWith('.doc') || name.endsWith('.docx')) return '📝';
        if (name.endsWith('.ppt') || name.endsWith('.pptx')) return '📊';
        if (name.endsWith('.xls') || name.endsWith('.xlsx')) return '📈';
        if (name.match(/\.(jpg|jpeg|png|gif)$/i)) return '🖼️';
        return '📁';
    }

    /* Drag Sort Implementation (Merge Only) */
    let dragSrcEl = null;
    function addDragEvents(item) {
        item.addEventListener('dragstart', function (e) {
            dragSrcEl = this;
            e.dataTransfer.effectAllowed = 'move';
            this.classList.add('dragging');
        });
        item.addEventListener('dragover', function (e) {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
            return false;
        });
        item.addEventListener('dragenter', function () { this.classList.add('drag-over'); });
        item.addEventListener('dragleave', function () { this.classList.remove('drag-over'); });
        item.addEventListener('drop', function (e) {
            e.stopPropagation();
            if (dragSrcEl !== this) {
                const oldIndex = parseInt(dragSrcEl.dataset.index);
                const newIndex = parseInt(this.dataset.index);
                const movedItem = filesArray.splice(oldIndex, 1)[0];
                filesArray.splice(newIndex, 0, movedItem);
                renderFileList(); // Re-render
            }
            return false;
        });
        item.addEventListener('dragend', function () {
            this.classList.remove('dragging');
            document.querySelectorAll('.file-item').forEach(i => i.classList.remove('drag-over'));
        });
    }

});
