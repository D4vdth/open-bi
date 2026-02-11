document.addEventListener('DOMContentLoaded', () => {
  const selectFileBtn = document.getElementById('selectFileBtn');
  const fileInfo = document.getElementById('fileInfo');
  const fileName = document.getElementById('fileName');
  const tableContainer = document.getElementById('tableContainer');
  const tableHead = document.getElementById('tableHead');
  const tableBody = document.getElementById('tableBody');
  const rowCount = document.getElementById('rowCount');
  const emptyState = document.getElementById('emptyState');
  const errorMessage = document.getElementById('errorMessage');

  selectFileBtn.addEventListener('click', async () => {
    try {
      errorMessage.classList.add('hidden');
      
      const filePath = await window.electronAPI.selectFile();
      
      if (!filePath) return;

      const fileNameText = filePath.split('\\').pop().split('/').pop();
      fileName.textContent = fileNameText;
      fileInfo.classList.remove('hidden');

      const result = await window.electronAPI.parseFile(filePath);

      if (result.success) {
        renderTable(result.data);
      } else {
        showError('Error al leer el archivo: ' + result.error);
      }
    } catch (error) {
      showError('Error inesperado: ' + error.message);
    }
  });

  function renderTable(data) {
    if (!data || data.length === 0) {
      showError('El archivo está vacío');
      return;
    }

    const columns = Object.keys(data[0]);

    const headerRow = document.createElement('tr');
    columns.forEach(column => {
      const th = document.createElement('th');
      th.className = 'px-6 py-4 text-sm font-semibold text-slate-700 uppercase tracking-wider border-b border-teal-200';
      th.textContent = column;
      headerRow.appendChild(th);
    });
    tableHead.innerHTML = '';
    tableHead.appendChild(headerRow);

    tableBody.innerHTML = '';
    data.forEach((row, index) => {
      const tr = document.createElement('tr');
      tr.className = index % 2 === 0 ? 'bg-white hover:bg-rose-50 transition-colors' : 'bg-slate-50 hover:bg-rose-50 transition-colors';
      
      columns.forEach(column => {
        const td = document.createElement('td');
        td.className = 'px-6 py-3 text-sm text-slate-600 border-b border-rose-50 whitespace-nowrap';
        const value = row[column];
        td.textContent = value !== undefined && value !== null ? value : '';
        td.title = td.textContent;
        tr.appendChild(td);
      });
      
      tableBody.appendChild(tr);
    });

    rowCount.textContent = `Mostrando ${data.length} fila${data.length !== 1 ? 's' : ''}`;

    tableContainer.classList.remove('hidden');
    emptyState.classList.add('hidden');
  }

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    tableContainer.classList.add('hidden');
    emptyState.classList.remove('hidden');
  }
});
