// Global variables
let currentPage = 1;
const totalPages = 200;
const photosPerPage = 4;

// Sample photo data - Unsplash URLs for demonstration
const samplePhotos = [
    {
        id: 1,
        url: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=300&h=200&fit=crop',
        date: '18 Oct 2020',
        views: '9,906 views'
    },
    {
        id: 2,
        url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300&h=200&fit=crop',
        date: '14 Oct 2020',
        views: '16,100 views'
    },
    {
        id: 3,
        url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=300&h=200&fit=crop',
        date: '12 Oct 2020',
        views: '12,460 views'
    },
    {
        id: 4,
        url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=200&fit=crop',
        date: '10 Oct 2020',
        views: '11,402 views'
    },
    {
        id: 5,
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
        date: '08 Oct 2020',
        views: '8,755 views'
    },
    {
        id: 6,
        url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=300&h=200&fit=crop',
        date: '06 Oct 2020',
        views: '15,230 views'
    },
    {
        id: 7,
        url: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=200&fit=crop',
        date: '04 Oct 2020',
        views: '13,890 views'
    },
    {
        id: 8,
        url: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=300&h=200&fit=crop',
        date: '02 Oct 2020',
        views: '9,567 views'
    },
    {
        id: 9,
        url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=300&h=200&fit=crop',
        date: '01 Oct 2020',
        views: '7,234 views'
    },
    {
        id: 10,
        url: 'https://images.unsplash.com/photo-1500964757637-c85e8a162699?w=300&h=200&fit=crop',
        date: '30 Sep 2020',
        views: '11,890 views'
    },
    {
        id: 11,
        url: 'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=300&h=200&fit=crop',
        date: '28 Sep 2020',
        views: '14,567 views'
    },
    {
        id: 12,
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300&h=200&fit=crop',
        date: '26 Sep 2020',
        views: '8,432 views'
    },
    {
        id: 13,
        url: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=300&h=200&fit=crop',
        date: '24 Sep 2020',
        views: '12,109 views'
    },
    {
        id: 14,
        url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=300&h=200&fit=crop',
        date: '22 Sep 2020',
        views: '9,876 views'
    },
    {
        id: 15,
        url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',
        date: '20 Sep 2020',
        views: '16,543 views'
    },
    {
        id: 16,
        url: 'https://images.unsplash.com/photo-1515041219749-89347f83291a?w=300&h=200&fit=crop',
        date: '18 Sep 2020',
        views: '13,221 views'
    }
];

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    loadPhotos(currentPage);
    updatePagination();
    updatePageInfo();
});

// Load photos for current page
function loadPhotos(page) {
    const photoGrid = document.getElementById('photoGrid');
    photoGrid.innerHTML = '';
    
    // Calculate which photos to show
    const startIndex = (page - 1) * photosPerPage;
    const endIndex = startIndex + photosPerPage;
    const photosToShow = generatePhotosForPage(page);
    
    photosToShow.forEach(photo => {
        const photoCard = createPhotoCard(photo);
        photoGrid.appendChild(photoCard);
    });
    
    // Add loading animation
    photoGrid.classList.add('loading');
    setTimeout(() => {
        photoGrid.classList.remove('loading');
    }, 300);
}

// Generate photos for a specific page
function generatePhotosForPage(page) {
    const photos = [];
    for (let i = 0; i < photosPerPage; i++) {
        const photoIndex = ((page - 1) * photosPerPage + i) % samplePhotos.length;
        const basePhoto = samplePhotos[photoIndex];
        photos.push({
            ...basePhoto,
            id: (page - 1) * photosPerPage + i + 1,
            views: generateRandomViews()
        });
    }
    return photos;
}

// Generate random view count
function generateRandomViews() {
    const views = Math.floor(Math.random() * 20000) + 5000;
    return views.toLocaleString() + ' views';
}

// Create photo card HTML element
function createPhotoCard(photo) {
    const card = document.createElement('div');
    card.className = 'photo-card';
    card.innerHTML = `
        <img src="${photo.url}" alt="Photo ${photo.id}" loading="lazy">
        <div class="photo-card-info">
            <span class="photo-date">${photo.date}</span>
            <span class="photo-views">
                <i class="fas fa-eye"></i>
                ${photo.views}
            </span>
        </div>
    `;
    
    // Add click event for photo preview
    card.addEventListener('click', () => openPhotoModal(photo));
    
    return card;
}

// Open photo in modal (placeholder function)
function openPhotoModal(photo) {
    // This would open a modal with the full-size photo
    console.log('Opening photo:', photo);
    // You can implement a modal here if needed
}

// Update pagination
function updatePagination() {
    const pageNumbers = document.getElementById('pageNumbers');
    pageNumbers.innerHTML = '';
    
    // Show up to 5 page numbers around current page
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => goToPage(i);
        pageNumbers.appendChild(pageBtn);
    }
    
    // Update prev/next buttons
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

// Update page info
function updatePageInfo() {
    document.getElementById('currentPage').textContent = currentPage;
    document.getElementById('totalPages').textContent = totalPages;
}

// Go to specific page
function goToPage(page) {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
        currentPage = page;
        loadPhotos(currentPage);
        updatePagination();
        updatePageInfo();
        
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
}

// Previous page
function previousPage() {
    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
}

// Next page
function nextPage() {
    if (currentPage < totalPages) {
        goToPage(currentPage + 1);
    }
}

// Search functionality
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim();
    
    if (searchTerm) {
        // Filter photos based on search term
        // This is a placeholder - in a real app you'd send this to a server
        console.log('Searching for:', searchTerm);
        
        // Show search results message
        showSearchResults(searchTerm);
    }
}

// Show search results
function showSearchResults(searchTerm) {
    const photoGrid = document.getElementById('photoGrid');
    photoGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; color: #666;">
            <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #17a2b8;"></i>
            <h3>Search Results for "${searchTerm}"</h3>
            <p>No photos found matching your search criteria.</p>
            <button class="btn btn-primary" onclick="clearSearch()" style="margin-top: 1rem;">
                Clear Search
            </button>
        </div>
    `;
}

// Clear search and return to normal view
function clearSearch() {
    document.getElementById('searchInput').value = '';
    loadPhotos(currentPage);
}

// Handle search input enter key
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        this.classList.add('active');
    });
});

// Add loading animation styles
const style = document.createElement('style');
style.textContent = `
    .photo-grid.loading .photo-card {
        opacity: 0;
        transform: translateY(20px);
        animation: fadeInUp 0.5s ease forwards;
    }
    
    .photo-grid.loading .photo-card:nth-child(2) {
        animation-delay: 0.1s;
    }
    
    .photo-grid.loading .photo-card:nth-child(3) {
        animation-delay: 0.2s;
    }
    
    .photo-grid.loading .photo-card:nth-child(4) {
        animation-delay: 0.3s;
    }
    
    @keyframes fadeInUp {
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (e.key === 'ArrowLeft' && currentPage > 1) {
            previousPage();
        } else if (e.key === 'ArrowRight' && currentPage < totalPages) {
            nextPage();
        }
    }
});

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('active');
});
