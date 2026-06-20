 const API_URL = 'http://localhost:3001/cartoons';

        function getCartoonId() {
            const urlParams = new URLSearchParams(window.location.search);
            return urlParams.get('id');
        }

      
        function createRating(ratingValue) {
            let numericRating = parseFloat(ratingValue) || 0;
            numericRating = Math.min(5, Math.max(0, numericRating));
            
            const fullStars = Math.floor(numericRating);
            const hasHalfStar = numericRating % 1 >= 0.5;
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            
            let starsHtml = '';
            
            for (let i = 0; i < fullStars; i++) {
                starsHtml += '<i class="fas fa-star"></i>';
            }
            
            if (hasHalfStar) {
                starsHtml += '<i class="fas fa-star-half-alt"></i>';
            }
            
            for (let i = 0; i < emptyStars; i++) {
                starsHtml += '<i class="far fa-star"></i>';
            }
            
            return starsHtml;
        }

       
        async function fetchCartoonDetails() {
            const cartoonId = getCartoonId();
            if (!cartoonId) {
                showError('No cartoon ID specified in URL');
                return;
            }

            try {
                const response = await fetch(`${API_URL}/${cartoonId}`);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const cartoon = await response.json();
                displayCartoonDetails(cartoon);
            } catch (error) {
                console.error('Error fetching cartoon details:', error);
                showError('Failed to load cartoon details. Please try again later.');
            }
        }

      
        function displayCartoonDetails(cartoon) {
            const detailsContainer = document.getElementById('cartoon-details');
            
            if (!cartoon) {
                showError('Cartoon not found');
                return;
            }

            detailsContainer.innerHTML = `
                <div class="details-header">
                    <div class="cartoon-poster">
                        <img src="${cartoon.image || 'https://via.placeholder.com/400x500'}" 
                             alt="${cartoon.title}"
                             onerror="this.src='https://via.placeholder.com/400x500'">
                    </div>
                    <div class="details-main">
                        <h1>${cartoon.title}</h1>
                        <div class="details-meta">
                            <div class="meta-item rating">
                                ${createRating(cartoon.rating)}
                                <span>${cartoon.rating || 'N/A'}</span>
                            </div>
                            <div class="meta-item">
                                <i class="fas fa-tag"></i>
                                <span>${cartoon.genre || 'Unknown'}</span>
                            </div>
                        </div>
                        <p class="description">${cartoon.description || 'No description available.'}</p>
                        <div class="details-actions">
                            <button class="btn btn-primary">
                                <i class="fas fa-play"></i> Watch Now
                            </button>
                            <button class="btn btn-secondary">
                                <i class="fas fa-plus"></i> Add to Favorites
                            </button>
                            <button class="btn btn-outline">
                                <i class="fas fa-share"></i> Share
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }

      
        function showError(message) {
            document.getElementById('cartoon-details').innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-circle"></i>
                    <h3>Error</h3>
                    <p>${message}</p>
                    <button class="btn btn-primary" onclick="window.location.href='index.html'">
                        <i class="fas fa-home"></i> Back to Home
                    </button>
                </div>
            `;
        }

       
        document.addEventListener('DOMContentLoaded', fetchCartoonDetails);