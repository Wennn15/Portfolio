document.addEventListener('DOMContentLoaded', function() {
    // Date picker functionality
    const dobInput = document.getElementById('dob');
    const calendarIcon = document.querySelector('.calendar-icon');
    
    // Set today as max date
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    
    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;
    
    const maxDate = yyyy + '-' + mm + '-' + dd;
    
    // Create hidden date input for actual date picking
    const hiddenDateInput = document.createElement('input');
    hiddenDateInput.type = 'date';
    hiddenDateInput.style.position = 'absolute';
    hiddenDateInput.style.opacity = '0';
    hiddenDateInput.style.height = '0';
    hiddenDateInput.style.width = '0';
    hiddenDateInput.style.zIndex = '-1';
    hiddenDateInput.max = maxDate;
    document.querySelector('.date-input-container').appendChild(hiddenDateInput);
    
    // Format date as dd/mm/yyyy
    function formatDate(dateString) {
        if (!dateString) return '';
        
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        
        return `${day}/${month}/${year}`;
    }
    
    // Update visible input when hidden date is selected
    hiddenDateInput.addEventListener('change', function() {
        dobInput.value = formatDate(this.value);
        dobInput.classList.add('filled');
        
        // Trigger change event on original input
        const event = new Event('change');
        dobInput.dispatchEvent(event);
    });
    
    // Open date picker when clicking on input or icon
    dobInput.addEventListener('click', function() {
        hiddenDateInput.showPicker();
    });
    
    calendarIcon.addEventListener('click', function() {
        hiddenDateInput.showPicker();
    });
}); 
