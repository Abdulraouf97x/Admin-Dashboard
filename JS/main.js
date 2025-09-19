document.addEventListener('DOMContentLoaded', () => {

    // --- Selectors and DOM elements ---
    const sidebarMenu = document.querySelector('.sidebar-menu');
    const pageContents = document.querySelectorAll('.page-content');
    const generalModal = document.getElementById('generalModal');
    const modalDetails = document.getElementById('modal-details');
    const closeBtn = document.querySelector('.close-btn');
    const statCards = document.querySelectorAll('.stat-card');
    const themeToggle = document.querySelector('.theme-toggle');
    const notificationsIcon = document.querySelector('.notifications-icon');
    const notificationsDropdown = document.querySelector('.notifications-dropdown');
    const allUsersTableBody = document.getElementById('all-users-table').querySelector('tbody');
    const loadingIndicator = document.querySelector('.loading-indicator');
    const productsContainer = document.querySelector('.product-cards-container');
    const tasksGrid = document.querySelector('.task-card-grid');
    const invoiceTableBody = document.getElementById('invoice-table-body');
    const clientTableBody = document.getElementById('client-table').querySelector('tbody');
    const mailListContainer = document.querySelector('.mail-list-container');
    const mailDetailsPanel = document.querySelector('.mail-details');
    const mailComposerPanel = document.querySelector('.mail-composer');
    const composeBtn = document.querySelector('.compose-btn');
    const backToListBtn = document.querySelector('.back-to-list-btn');

    // --- Mock Data Sets (Massive, for realism) ---
    const allUsers = [];
    for (let i = 1; i <= 500; i++) {
        allUsers.push({ id: i, name: `User Name ${i}`, email: `user${i}@example.com`, joined: `2024-06-${(i % 30) + 1}`, status: i % 3 === 0 ? 'Pending' : 'Active', });
    }
    const clients = [];
    for (let i = 1; i <= 150; i++) {
        clients.push({ id: i, company: `Client Corp ${i}`, contact: `Contact Person ${i}`, email: `client${i}@example.com`, status: i % 4 === 0 ? 'Active' : (i % 4 === 1 ? 'Prospect' : 'Inactive') });
    }
    const activityLog = [
        { id: 1, type: 'user_register', title: 'New user registered: John Doe', details: 'A new user successfully signed up. Welcome!', time: '5 minutes ago', icon: 'fas fa-user-plus' },
        { id: 2, type: 'order_placed', title: 'New order placed: Order #12345', details: 'Order #12345 has been placed for $150. Shipping status is pending.', time: '1 hour ago', icon: 'fas fa-dollar-sign' },
        { id: 3, type: 'crm_update', title: 'CRM update: Client added', details: 'A new client, Client Corp 50, was added to the CRM.', time: '2 hours ago', icon: 'fas fa-handshake' },
        { id: 4, type: 'data_backup', title: 'Daily data backup complete', details: 'Scheduled daily database backup completed successfully.', time: 'yesterday', icon: 'fas fa-server' },
    ];
    const products = [];
    for (let i = 1; i <= 80; i++) {
        products.push({ id: i, name: `Product Title ${i}`, price: (Math.random() * 100 + 10).toFixed(2), stock: Math.floor(Math.random() * 500), image: `https://via.placeholder.com/300x200?text=Product+${i}`, description: `Detailed description for Product ID ${i}.`});
    }
    const messages = [];
    for (let i = 1; i <= 200; i++) {
        messages.push({ id: i, sender: `Sender ${i}`, subject: `Subject of Message ${i}`, content: `Hello, this is the full content of the message from Sender ${i}. It is a detailed inquiry.`, date: `2025-09-17 ${10 + i % 12}:00`, read: i > 5 ? true : false});
    }
    const tasks = [];
    for (let i = 1; i <= 60; i++) {
        tasks.push({ id: i, title: `Task for Project ${Math.floor(i / 5) + 1}`, description: `Detailed description for Task ID ${i}.`, progress: Math.floor(Math.random() * 100), dueDate: `2025-09-${20 + (i % 10)}`, status: i % 5 === 0 ? 'Completed' : 'In Progress'});
    }
    const invoices = [];
    for (let i = 1; i <= 120; i++) {
        invoices.push({ id: `INV-00${i}`, customer: `Customer ${i}`, amount: (Math.random() * 500 + 50).toFixed(2), status: i % 4 === 0 ? 'Paid' : (i % 4 === 1 ? 'Pending' : 'Overdue'), issueDate: `2025-08-${(i % 28) + 1}`});
    }
    const notifications = [
        { id: 1, message: 'New user signed up!', time: 'Just now' },
        { id: 2, message: 'A new message received.', time: '10 minutes ago' },
        { id: 3, message: 'Sales dropped by 5%', time: '30 minutes ago' },
        { id: 4, message: 'Server reboot successful.', time: '1 hour ago' },
        { id: 5, message: 'New order placed.', time: '2 hours ago' },
        { id: 6, message: 'Task "Review Q3 Report" is overdue.', time: 'Yesterday' },
        { id: 7, message: 'CRM: Client Corp 15 updated.', time: 'Yesterday' },
    ];

    // --- Page State & Utilities ---
    let currentPage = 1;
    const itemsPerPage = 20;

    // --- Function to Render all content for each page ---
    function renderPageContent(pageId) {
        if (pageId === 'dashboard') {
            renderRecentUsers();
            renderActivityLog();
        } else if (pageId === 'users') {
            allUsersTableBody.innerHTML = '';
            currentPage = 1;
            renderAllUsers(currentPage);
            document.querySelector('.all-users').addEventListener('scroll', handleInfiniteScroll);
        } else if (pageId === 'crm') {
            renderClients(clients);
        } else if (pageId === 'products') {
            renderProducts(products);
        } else if (pageId === 'mail') {
            renderMailList(messages);
        } else if (pageId === 'tasks') {
            renderTasks(tasks);
        } else if (pageId === 'invoices') {
            renderInvoices(invoices);
        } else {
            // Un-bind infinite scroll from other pages
            const usersPageContainer = document.querySelector('.all-users');
            if (usersPageContainer) {
                usersPageContainer.removeEventListener('scroll', handleInfiniteScroll);
            }
        }
    }

    // --- Rendering Functions ---
    function renderRecentUsers() {
        const tableBody = document.querySelector('.recent-users tbody');
        tableBody.innerHTML = '';
        allUsers.slice(0, 5).forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td><a href="#" class="user-name" data-id="${user.id}">${user.name}</a></td>
                <td>${user.joined}</td>
                <td><span class="status-${user.status.toLowerCase()}">${user.status}</span></td>
                <td><button class="action-btn edit-btn"><i class="fas fa-edit"></i></button></td>
            `;
            tableBody.appendChild(row);
        });
    }
    
    function renderActivityLog() {
        const activityTimeline = document.querySelector('.activity-timeline');
        activityTimeline.innerHTML = '';
        activityLog.forEach(activity => {
            const item = document.createElement('div');
            item.classList.add('activity-item');
            item.innerHTML = `
                <div class="activity-icon"><i class="${activity.icon}"></i></div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.details}</p>
                </div>
                <div class="activity-time">${activity.time}</div>
            `;
            activityTimeline.appendChild(item);
        });
    }
    
    function renderAllUsers(page) {
        const startIndex = (page - 1) * itemsPerPage;
        const endIndex = startIndex + itemsPerPage;
        const usersToRender = allUsers.slice(startIndex, endIndex);

        usersToRender.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.id}</td>
                <td><a href="#" class="user-name" data-id="${user.id}">${user.name}</a></td>
                <td>${user.email}</td>
                <td>${user.joined}</td>
                <td><span class="status-${user.status.toLowerCase()}">${user.status}</span></td>
            `;
            allUsersTableBody.appendChild(row);
        });
    }
    
    function renderClients(clientList) {
        clientTableBody.innerHTML = '';
        clientList.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${client.id}</td>
                <td>${client.company}</td>
                <td>${client.contact}</td>
                <td>${client.email}</td>
                <td><span class="status-${client.status.toLowerCase()}">${client.status}</span></td>
                <td>
                    <button class="action-btn"><i class="fas fa-edit"></i></button>
                    <button class="action-btn"><i class="fas fa-trash-alt"></i></button>
                </td>
            `;
            clientTableBody.appendChild(row);
        });
    }
    
    function renderProducts(productList) {
        productsContainer.innerHTML = '';
        productList.forEach(product => {
            const card = document.createElement('div');
            card.classList.add('product-card');
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>Stock: ${product.stock}</p>
                    <p class="price">$${product.price}</p>
                </div>
            `;
            productsContainer.appendChild(card);
        });
    }
    
    function renderMailList(mailList) {
        mailListContainer.innerHTML = '';
        const inboxCount = mailList.filter(m => !m.read).length;
        document.querySelector('.mail-folders .badge').textContent = inboxCount;

        mailList.forEach(mail => {
            const item = document.createElement('div');
            item.classList.add('mail-list-item');
            if (!mail.read) { item.classList.add('unread'); }
            item.setAttribute('data-id', mail.id);
            item.innerHTML = `
                <div class="mail-sender">${mail.sender}</div>
                <div class="mail-subject">${mail.subject}</div>
                <div class="mail-date">${mail.date}</div>
            `;
            mailListContainer.appendChild(item);
        });
        
        // Attach click listener for messages
        mailListContainer.querySelectorAll('.mail-list-item').forEach(item => {
            item.addEventListener('click', () => {
                const messageId = parseInt(item.dataset.id);
                const message = messages.find(m => m.id === messageId);
                showMailDetails(message);
            });
        });
    }
    
    function renderTasks(taskList) {
        tasksGrid.innerHTML = '';
        taskList.forEach(task => {
            const card = document.createElement('div');
            card.classList.add('task-card');
            card.setAttribute('data-status', task.status);
            card.innerHTML = `
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <div class="progress-bar">
                    <div class="progress-bar-fill" style="width: ${task.progress}%;"></div>
                </div>
                <small>Due: ${task.dueDate}</small>
            `;
            tasksGrid.appendChild(card);
        });
    }
    
    function renderInvoices(invoiceList) {
        invoiceTableBody.innerHTML = '';
        invoiceList.forEach(invoice => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${invoice.id}</td>
                <td>${invoice.customer}</td>
                <td>$${invoice.amount}</td>
                <td><span class="status-${invoice.status.toLowerCase()}">${invoice.status}</span></td>
                <td>${invoice.issueDate}</td>
                <td>
                    <button class="action-btn"><i class="fas fa-eye"></i></button>
                    <button class="action-btn"><i class="fas fa-file-download"></i></button>
                </td>
            `;
            invoiceTableBody.appendChild(row);
        });
    }
    
    function renderNotifications() {
        const list = document.querySelector('.notifications-list');
        list.innerHTML = '';
        notifications.forEach(notif => {
            const item = document.createElement('div');
            item.classList.add('notification-item');
            item.innerHTML = `
                <p>${notif.message}</p>
                <small>${notif.time}</small>
            `;
            list.appendChild(item);
        });
    }
    
    // --- Page Navigation and Infinite Scroll ---
    sidebarMenu.addEventListener('click', (e) => {
        const menuItem = e.target.closest('.menu-item');
        if (!menuItem) return;

        sidebarMenu.querySelectorAll('.menu-item').forEach(item => item.classList.remove('active'));
        menuItem.classList.add('active');

        const targetPageId = menuItem.dataset.page;
        pageContents.forEach(page => {
            page.classList.add('hidden');
            if (page.id === `${targetPageId}-page`) {
                page.classList.remove('hidden');
                renderPageContent(targetPageId); // Call renderer for the new page
            }
        });
    });

    function handleInfiniteScroll() {
        const container = document.querySelector('.all-users');
        if (container.scrollHeight - container.scrollTop === container.clientHeight) {
            if (currentPage * itemsPerPage < allUsers.length) {
                loadingIndicator.classList.remove('hidden');
                setTimeout(() => {
                    currentPage++;
                    renderAllUsers(currentPage);
                    loadingIndicator.classList.add('hidden');
                }, 1000); // Simulate network delay
            }
        }
    }

    // --- Mail Page Logic ---
    composeBtn.addEventListener('click', () => {
        document.querySelector('.mail-list').classList.add('hidden');
        document.querySelector('.mail-details').classList.add('hidden');
        mailComposerPanel.classList.remove('hidden');
    });

    backToListBtn.addEventListener('click', () => {
        document.querySelector('.mail-list').classList.remove('hidden');
        document.querySelector('.mail-details').classList.add('hidden');
        mailComposerPanel.classList.add('hidden');
    });
    
    function showMailDetails(message) {
        document.querySelector('.mail-list').classList.add('hidden');
        mailComposerPanel.classList.add('hidden');
        mailDetailsPanel.classList.remove('hidden');
        
        const detailsContent = mailDetailsPanel.querySelector('.mail-details-content');
        const detailsSubject = mailDetailsPanel.querySelector('.mail-details-header h4');
        
        detailsSubject.textContent = message.subject;
        detailsContent.innerHTML = `<p><strong>From:</strong> ${message.sender}</p><p><strong>Date:</strong> ${message.date}</p><hr><p>${message.content}</p>`;
    }

    // --- CRM Search Logic ---
    document.getElementById('crm-search').addEventListener('keyup', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredClients = clients.filter(client => {
            return client.company.toLowerCase().includes(searchTerm) || client.contact.toLowerCase().includes(searchTerm) || client.email.toLowerCase().includes(searchTerm);
        });
        renderClients(filteredClients);
    });

    // --- Chart.js Initialization and other helpers... ---
    new Chart(document.getElementById('quarterlySalesChart').getContext('2d'), { type: 'line', data: { labels: ['Q1', 'Q2', 'Q3', 'Q4'], datasets: [{ label: 'Sales ($)', data: [15000, 25000, 35000, 45000], borderColor: '#007bff', tension: 0.4, fill: false, pointBackgroundColor: '#007bff', pointBorderColor: '#fff', pointHoverBackgroundColor: '#fff', pointHoverBorderColor: '#007bff', pointRadius: 5, pointHoverRadius: 8 }] }, options: { responsive: true, scales: { y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.1)' } }, x: { grid: { color: 'rgba(0,0,0,0.1)' } } } } });
    new Chart(document.getElementById('demographicsChart').getContext('2d'), { type: 'doughnut', data: { labels: ['20-30', '31-40', '41-50', '50+'], datasets: [{ data: [35, 30, 20, 15], backgroundColor: ['#007bff', '#28a745', '#ffc107', '#dc3545'] }] }, options: { responsive: true, cutout: '70%', plugins: { legend: { position: 'bottom' } } } });
    new Chart(document.getElementById('trafficChart').getContext('2d'), { type: 'pie', data: { labels: ['Social Media', 'Direct', 'Referral', 'Organic'], datasets: [{ data: [40, 25, 20, 15], backgroundColor: ['#007bff', '#28a745', '#ffc107', '#dc3545'] }] }, options: { responsive: true, plugins: { legend: { position: 'bottom' } } } });

    // --- Initial Renders ---
    renderPageContent('dashboard');
    renderNotifications();
});