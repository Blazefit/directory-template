(function() {
  let searchIndex = [];
  
  async function loadSearchIndex() {
    try {
      const basePath = document.querySelector('link[rel="canonical"]')
        ?.href.match(/^https?:\/\/[^/]+([^?#]*)/)?.[1]
        .replace(/\/[^/]*$/, '') || '';
      
      const response = await fetch(basePath + '/search-index.json');
      searchIndex = await response.json();
    } catch (error) {
      console.error('Failed to load search index:', error);
    }
  }
  
  function normalizeString(str) {
    return str.toLowerCase().trim();
  }
  
  function searchListings(query) {
    const normalizedQuery = normalizeString(query);
    
    if (!normalizedQuery) {
      return [];
    }
    
    const results = searchIndex.filter(listing => {
      return (
        normalizeString(listing.name).includes(normalizedQuery) ||
        normalizeString(listing.city).includes(normalizedQuery) ||
        normalizeString(listing.state).includes(normalizedQuery) ||
        normalizeString(listing.zip).includes(normalizedQuery) ||
        normalizeString(listing.services).includes(normalizedQuery)
      );
    });
    
    results.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
    
    return results.slice(0, 10);
  }
  
  function displayResults(results) {
    const resultsContainer = document.getElementById('searchResults');
    
    if (!results || results.length === 0) {
      resultsContainer.innerHTML = '<p style="padding: 1rem;">No results found. Try different keywords.</p>';
      resultsContainer.style.display = 'block';
      return;
    }
    
    const basePath = window.location.pathname.match(/^(.*?)(?:\/[^/]*)?$/)?.[1] || '';
    
    const html = results.map(listing => {
      const badge = listing.featured ? '<span class="featured-badge" style="font-size: 0.75rem; margin-left: 0.5rem;">Featured</span>' : '';
      return `
        <div class="search-result-item">
          <h3><a href="${basePath}/listing/${listing.id}/">${listing.name}</a>${badge}</h3>
          <p class="search-result-location">${listing.city}, ${listing.state} ${listing.zip}</p>
          <p class="search-result-location" style="font-size: 0.875rem;">${listing.services}</p>
        </div>
      `;
    }).join('');
    
    resultsContainer.innerHTML = html;
    resultsContainer.style.display = 'block';
  }
  
  function handleSearch() {
    const query = document.getElementById('searchInput').value;
    const results = searchListings(query);
    displayResults(results);
  }
  
  document.addEventListener('DOMContentLoaded', async function() {
    await loadSearchIndex();
    
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn) {
      searchBtn.addEventListener('click', handleSearch);
    }
    
    if (searchInput) {
      searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          handleSearch();
        }
      });
      
      searchInput.addEventListener('input', function() {
        if (this.value.trim() === '') {
          document.getElementById('searchResults').style.display = 'none';
        }
      });
    }
    
    document.addEventListener('click', function(e) {
      const resultsContainer = document.getElementById('searchResults');
      const searchBox = document.querySelector('.search-box');
      
      if (resultsContainer && searchBox && 
          !resultsContainer.contains(e.target) && 
          !searchBox.contains(e.target)) {
        resultsContainer.style.display = 'none';
      }
    });
    
    const urlParams = new URLSearchParams(window.location.search);
    const queryParam = urlParams.get('q');
    if (queryParam && searchInput) {
      searchInput.value = queryParam;
      handleSearch();
    }
  });
})();
