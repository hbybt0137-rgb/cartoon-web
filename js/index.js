
        const API_URL = 'http://localhost:3001/cartoons';
        
        document.addEventListener('DOMContentLoaded', function() {
            const apiCartoonsContainer = document.getElementById('api-cartoons');

     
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
            
            function createCartoonCard(cartoon) {
                const imageUrl = cartoon.image;
                return `
                    <div class="cartoon" data-id="${cartoon.id}">
                        <img src="${imageUrl}" 
                             alt="${cartoon.title}"
                            ">
                        <h4>${cartoon.title}</h4>
                        <div class="rating">
                            ${createRating(cartoon.rating)}
                        </div>
                        <p>${cartoon.description || 'No description available.'}</p>
                        ${cartoon.genre ? `<div class="year">${cartoon.genre}</div>` : ''}
                    </div>
                `;
            }
       
            async function fetchCartoons() {
                try {
                    const response = await fetch(API_URL);
                    
                    if (!response.ok) {
                        throw new Error(`API returned ${response.status}`);
                    }
                    
                    const cartoons = await response.json();
                    
                    apiCartoonsContainer.innerHTML = '';
                    
                    if (cartoons && cartoons.length > 0) {
                        const cartoonsToShow = cartoons;
                        
                        cartoonsToShow.forEach(cartoon => {
                            const cartoonCard = createCartoonCard(cartoon);
                            apiCartoonsContainer.innerHTML += cartoonCard;
                        });
                        
                   
                        document.querySelectorAll('#api-cartoons .cartoon').forEach(card => {
                            card.addEventListener('click', function() {
                                const cartoonId = this.getAttribute('data-id');
                                if (cartoonId) {
                                    window.location.href = `details.html?id=${cartoonId}`;
                                }
                            });
                        });
                    } else {
                        apiCartoonsContainer.innerHTML = '<div class="error">No cartoons found.</div>';
                    }
                    
                } catch (error) {
                    apiCartoonsContainer.innerHTML = `
                        <div class="error">
                            <p>Failed to load cartoons from API.</p>
                        </div>
                    `;
                }
            }
            
            fetchCartoons();
        });