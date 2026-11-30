/* ---------------- Export Filtered (Excel) ---------------- */
window.exportFilteredRecords = function(){
  const rows = getCombinedFiltered();
  if(!rows.length){ createToast('No records to export','warn'); return; }
  
  const excelData = rows.map(r => {
    const isAmb = r.subtype === 'ambulance';
    if(isAmb) {
      return {
        'Type': 'Ambulance',
        'ID': r.id,
        'Date': r.date || '',
        'Time': r.time || '',
        'Patient Name': r.name || '',
        'Address': r.address || '',
        'Contact': r.contact || '',
        'Pickup Point': r.point || '',
        'Destination': r.destination || '',
        'Medical Case': r.case || '',
        'Driver': r.driver || '',
        'Encoded By': r.encoded_by || '',
        'Date Encoded': r.date_encoded || '',
        'Time Encoded': r.time_encoded || ''
      };
    } else {
      return {
        'Type': 'Incident',
        'ID': r.id,
        'Date': r.date || '',
        'Time': r.time || '',
        'Description': r.desc || '',
        'Victims': (r.victims || []).join(', '),
        'Injuries': r.injuries || '',
        'Responders': (r.responders || []).join(', '),
        'Actions Taken': r.actions || '',
        'Hospital': r.hospital || '',
        'Encoded By': r.encoded_by || '',
        'Date Encoded': r.date_encoded || '',
        'Time Encoded': r.time_encoded || ''
      };
    }
  });

  const ws = XLSX.utils.json_to_sheet(excelData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Filtered Records");
  XLSX.writeFile(wb, `Emergency_Records_Export_${new Date().toISOString().split('T')[0]}.xlsx`);
  createToast('Excel export downloaded','success');
};

/* ---------------- Print All Details (Expanded) ---------------- */
window.printAllRecords = function() {
  const rows = getCombinedFiltered();
  if(!rows.length){ createToast('No records to print','warn'); return; }
  
  let html = `<h2>Emergency Records Detailed Report</h2>`;
  html += `<table style="width:100%; border-collapse:collapse; font-size:11px;">
    <thead>
      <tr style="background:#f4f4f4;">
        <th style="border:1px solid #ddd; padding:4px;">Type</th>
        <th style="border:1px solid #ddd; padding:4px;">Date/Time</th>
        <th style="border:1px solid #ddd; padding:4px;">Patient/Incident</th>
        <th style="border:1px solid #ddd; padding:4px;">Location/Details</th>
        <th style="border:1px solid #ddd; padding:4px;">Driver/Hospital</th>
        <th style="border:1px solid #ddd; padding:4px;">Encoder</th>
      </tr>
    </thead>
    <tbody>`;
    
  rows.forEach(r => {
    const isAmb = r.subtype === 'ambulance';
    const mainLabel = isAmb ? `<strong>Patient:</strong> ${esc(r.name)}` : `<strong>Desc:</strong> ${esc(r.desc)}`;
    const details = isAmb ? 
      `<strong>From:</strong> ${esc(r.point)}<br><strong>To:</strong> ${esc(r.destination)}<br><strong>Case:</strong> ${esc(r.case)}` : 
      `<strong>Victims:</strong> ${esc((r.victims||[]).join(', '))}<br><strong>Injuries:</strong> ${esc(r.injuries)}<br><strong>Actions:</strong> ${esc(r.actions)}`;
    const staff = isAmb ? `<strong>Driver:</strong> ${esc(r.driver)}` : `<strong>Hospital:</strong> ${esc(r.hospital)}`;
    
    html += `<tr>
      <td style="border:1px solid #ddd; padding:4px; color:${isAmb?'#b30000':'#0b63c4'}">${isAmb?'Ambulance':'Incident'}</td>
      <td style="border:1px solid #ddd; padding:4px;">${r.date}<br>${r.time}</td>
      <td style="border:1px solid #ddd; padding:4px;">${mainLabel}</td>
      <td style="border:1px solid #ddd; padding:4px;">${details}</td>
      <td style="border:1px solid #ddd; padding:4px;">${staff}</td>
      <td style="border:1px solid #ddd; padding:4px; font-size:10px;">${esc(r.encoded_by)}<br>${r.date_encoded}</td>
    </tr>`;
  });
  
  html += `</tbody></table>`;
  
  const w = window.open('','_blank');
  w.document.write(`<html><head><title>Detailed Report</title><style>body{font-family:Arial;padding:20px} h2{text-align:center} @page{size:Letter landscape;margin:0.5in}</style></head><body>${html}</body></html>`);
  w.document.close();
  setTimeout(() => w.print(), 500);
};

/* ---------------- Print current view helper ---------------- */
window.printCurrentView = function(){
  if(currentAllView === 'weekly') printWeekly();
  else if(currentAllView === 'monthly') printMonthly();
  else {
    // print table HTML as-is (simple)
    const w = window.open('','_blank');
    w.document.write(`<html><head><title>Records</title><style>@page{size:Letter;margin:1in}body{font-family:Arial;padding:12px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:8px;text-align:left}</style></head><body>${document.getElementById('allOutput').innerHTML}</body></html>`);
    w.document.close();
    setTimeout(()=>w.print(),300);
  }
};

/* ---------------- Escaping helper ---------------- */
window.esc = function(str){
  if(!str) return '';
  return String(str).replace(/[&<>"']/g, function(m){
    return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"}[m];
  });
}
