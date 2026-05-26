function handleNav(element) {
    // 1. Remove 'active' class from all navigation items
    const items = document.querySelectorAll('.nav-item');
    items.forEach(item => {
        item.classList.remove('active');
    });

    // 2. Add 'active' class to the clicked item
    element.classList.add('active');

    // 3. Simple logic to show which page we "clicked"
    const pageName = element.innerText;
    console.log("Navigating to: " + pageName);
    
    // You can add logic here to hide/show different content sections
}
