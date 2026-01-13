/* tools.js */

document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const fileListContainer = document.getElementById('fileList');
    const mergeBtn = document.getElementById('mergeBtn');
    const statusMsg = document.getElementById('statusMsg');

    let filesArray = [];

    // Drag & Drop Events
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        dropZone.classList.add('dragover');
    }

    function unhighlight(e) {
        dropZone.classList.remove('dragover');
    }

    // Handle Drop
    dropZone.addEventListener('drop', handleDrop, false);
    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    // Handle File Input
    fileInput.addEventListener('change', function () {
        handleFiles(this.files);
        this.value = ''; // Reset input so same file can be selected again
    });

    function handleFiles(files) {
        const newFiles = [...files].filter(file => file.type === 'application/pdf');

        if (newFiles.length === 0 && files.length > 0) {
            alert("Only PDF files are allowed.");
            return;
        }

        if (filesArray.length + newFiles.length > 20) {
            alert("Maximum 20 files allowed.");
            return;
        }

        filesArray = [...filesArray, ...newFiles];
        renderFileList();
        updateMergeButton();
    }

    function renderFileList() {
        if (filesArray.length === 0) {
            fileListContainer.classList.add('hidden');
            return;
        }

        fileListContainer.classList.remove('hidden');
        fileListContainer.innerHTML = '';

        filesArray.forEach((file, index) => {
            const item = document.createElement('div');
            item.className = 'file-item';
            item.draggable = true;
            item.dataset.index = index;

            item.innerHTML = `
                <div class="file-info">
                    <span class="file-icon">📄</span>
                    <span class="file-name">${file.name}</span>
                    <span style="color: #999; font-size: 0.9em;">(${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
                <button class="remove-btn" title="Remove">❌</button>
            `;

            // Remove Event
            item.querySelector('.remove-btn').addEventListener('click', (e) => {
                e.preventDefault(); // Stop bug where it might trigger drop zone if overlapping (unlikely but safe)
                removeFile(index);
            });

            // Drag Sorting Events
            item.addEventListener('dragstart', handleDragStart);
            item.addEventListener('dragover', handleDragOver);
            item.addEventListener('drop', handleDropSort);
            item.addEventListener('dragend', handleDragEnd);

            fileListContainer.appendChild(item);
        });
    }

    function removeFile(index) {
        filesArray.splice(index, 1);
        renderFileList();
        updateMergeButton();
    }

    function updateMergeButton() {
        if (filesArray.length >= 2) {
            mergeBtn.disabled = false;
            mergeBtn.classList.remove('btn-disabled');
            mergeBtn.textContent = 'Merge PDF';
        } else {
            mergeBtn.disabled = true;
            mergeBtn.classList.add('btn-disabled');
            mergeBtn.textContent = 'Select at least 2 PDFs';
        }
    }

    // --- Sorting Logic ---
    let dragSrcEl = null;

    function handleDragStart(e) {
        dragSrcEl = this;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', this.innerHTML);
        this.classList.add('dragging');
    }

    function handleDragOver(e) {
        if (e.preventDefault) {
            e.preventDefault();
        }
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    function handleDropSort(e) {
        if (e.stopPropagation) {
            e.stopPropagation();
        }

        if (dragSrcEl !== this) {
            const oldIndex = parseInt(dragSrcEl.dataset.index);
            const newIndex = parseInt(this.dataset.index);

            // Reorder array
            const movedItem = filesArray.splice(oldIndex, 1)[0];
            filesArray.splice(newIndex, 0, movedItem);

            renderFileList();
        }
        return false;
    }

    function handleDragEnd() {
        this.classList.remove('dragging');
    }

    // --- Merge Logic ---
    mergeBtn.addEventListener('click', async () => {
        if (filesArray.length < 2) return;

        try {
            mergeBtn.disabled = true;
            mergeBtn.innerHTML = '<span class="spinner"></span> Merging...';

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

            mergeBtn.disabled = false;
            mergeBtn.textContent = 'Merge Again';

        } catch (err) {
            console.error(err);
            alert('An error occurred while merging PDFs. Please check if the files are valid.');
            mergeBtn.disabled = false;
            mergeBtn.textContent = 'Merge PDF';
        }
    });

    // Helper for download
    function download(data, filename, type) {
        const file = new Blob([data], { type: type });
        if (window.navigator.msSaveOrOpenBlob) // IE10+
            window.navigator.msSaveOrOpenBlob(file, filename);
        else { // Others
            const a = document.createElement("a");
            const url = URL.createObjectURL(file);
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            setTimeout(function () {
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            }, 0);
        }
    }
});
